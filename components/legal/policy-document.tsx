import type { PolicyContent } from "@/lib/legal/privacy-content";
import styles from "./policy-document.module.scss";

export default function PolicyDocument({
  content,
  version,
}: {
  content: PolicyContent;
  version: string;
}) {
  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.meta}>
            {content.effective} · {content.version} {version}
          </p>
          <p className={styles.intro}>{content.intro}</p>
        </header>

        {content.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={styles.section}
            aria-labelledby={`${section.id}-title`}
          >
            <h2 id={`${section.id}-title`} className={styles.heading}>
              {section.heading}
            </h2>
            {section.blocks.map((block, i) => {
              if (block.type === "p") {
                return (
                  <p key={i} className={styles.text}>
                    {block.text}
                  </p>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className={styles.list}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <table key={i} className={styles.table}>
                  <thead>
                    <tr>
                      {block.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, c) => (
                          <td key={c} data-label={block.head[c]}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })}
          </section>
        ))}
      </article>
    </main>
  );
}
