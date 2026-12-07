import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./industry-chapter.module.css";

type Shortcut = {
  id: string;
  title: { en: string; zh: string };
};

export function IndustryChapterShortcuts({ label, chapters, pathname = "" }: {
  label: string;
  chapters: readonly Shortcut[];
  pathname?: string;
}) {
  return <nav className={styles.chapterGrid} aria-label={label}>
    {chapters.map(chapter => <a
      className={styles.chapterCard}
      href={`${pathname}#${chapter.id}`}
      key={chapter.id}
    >
      <Copy {...chapter.title} />
    </a>)}
  </nav>;
}
