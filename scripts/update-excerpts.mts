/**
 * Fills in missing post excerpts (used as meta description and on blog cards) in Firestore `posts`.
 * It only writes `translations.<lang>.excerpt`, and never replaces an excerpt that already exists.
 *
 * Usage:
 *   npm run blog:excerpts -- content/blog/_excerpts/<file>.json            # dry run
 *   npm run blog:excerpts -- content/blog/_excerpts/<file>.json --commit   # write to Firestore
 *
 * File format: { "<slug>": { "es": "...", "en": "..." } }
 */
import { readFile } from "node:fs/promises";
import { z } from "zod";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const LANGS = ["es", "en"] as const;
const excerpt = z.string().trim().min(50).max(160);
const fileSchema = z.record(z.string().min(1), z.object({ es: excerpt, en: excerpt }));

function getServiceAccount(): Record<string, string> {
  const key = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!key || key === "{}") throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY is not set");
  return JSON.parse(key) as Record<string, string>;
}

async function main() {
  const args = process.argv.slice(2);
  const file = args.find((a) => !a.startsWith("--"));
  const commit = args.includes("--commit");
  if (!file) throw new Error("Usage: scripts/update-excerpts.mts <file.json> [--commit]");

  const excerpts = fileSchema.parse(JSON.parse(await readFile(file, "utf8")));
  const db = getFirestore(initializeApp({ credential: cert(getServiceAccount()) }));
  const { docs } = await db.collection("posts").get();

  const batch = db.batch();
  let pending = 0;
  for (const [slug, texts] of Object.entries(excerpts)) {
    const matches = docs.filter((d) => d.data().slug === slug);
    const [doc] = matches;
    if (!doc || matches.length > 1) throw new Error(`Expected one post with slug "${slug}", found ${matches.length}`);

    const translations = (doc.data().translations ?? {}) as Record<string, { excerpt?: string } | undefined>;
    const changes: Record<string, string> = {};
    for (const lang of LANGS) {
      if (!translations[lang]) console.log(`SKIP ${slug} [${lang}]: no translation`);
      else if (translations[lang].excerpt) console.log(`SKIP ${slug} [${lang}]: already has an excerpt`);
      else changes[`translations.${lang}.excerpt`] = texts[lang];
    }
    const count = Object.keys(changes).length;
    if (count === 0) continue;
    // The precondition aborts the whole batch if someone edited the post in the meantime.
    batch.update(doc.ref, changes, { lastUpdateTime: doc.updateTime });
    pending += count;
    console.log(`${slug}: ${Object.keys(changes).join(", ")}`);
  }

  if (!commit) {
    console.log(`\nDry run: ${pending} excerpts would be written. Re-run with --commit to write them.`);
    return;
  }
  if (pending > 0) await batch.commit();
  console.log(`\nWritten: ${pending} excerpts. Pages refresh within an hour.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  // exitCode instead of exit(): exiting while Firestore handles close crashes Node on Windows.
  process.exitCode = 1;
});
