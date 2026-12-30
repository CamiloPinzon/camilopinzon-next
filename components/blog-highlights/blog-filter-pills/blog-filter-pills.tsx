import styles from "./blog-filter-pills.module.scss";

interface BlogFilterPillsProps {
  tags: string[];
  activeTag: string;
  onTagChange: (tag: string) => void;
  label: string;
}

export default function BlogFilterPills({
  tags,
  activeTag,
  onTagChange,
  label,
}: BlogFilterPillsProps) {
  return (
    <nav aria-label={label}>
      <ul className={styles.pills}>
        {tags.map((tag) => (
          <li key={tag}>
            <button
              className={`badge badge--outline ${styles.pill}${activeTag === tag ? ` ${styles.pillActive}` : ""}`}
              onClick={() => onTagChange(tag)}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
