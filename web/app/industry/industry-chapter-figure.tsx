"use client";

import Image from "next/image";
import { useLanguage } from "../i18n/language-context";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./industry-chapter.module.css";

export type ChapterIllustration = {
  file: string;
  width: number;
  height: number;
  alt: { en: string; zh: string };
};

export function IndustryChapterFigure({ illustration, title, note }: {
  illustration: ChapterIllustration;
  title: ChapterIllustration["alt"];
  note?: ChapterIllustration["alt"];
}) {
  const { language } = useLanguage();
  const path = `/editorial/industry/${illustration.file}.png`;
  const linkLabel = language === "zh"
    ? `查看全尺寸示意图：${title.zh}`
    : `Open full-size illustration: ${title.en}`;

  return <figure className={styles.reference}>
    <a className={styles.diagramLink} href={path} aria-label={linkLabel}>
      <Image src={path} width={illustration.width} height={illustration.height}
        sizes="(max-width: 959px) calc(100vw - 64px), (max-width: 1328px) calc(100vw - 300px), 1040px"
        alt={illustration.alt[language]} loading="lazy" />
    </a>
    <figcaption className={styles.caption}>
      {note && <><Copy {...note} /><br /></>}
      <Copy en="User-supplied conceptual illustration. Select the image to open it at full size."
        zh="用户提供的概念示意图。选择图片可查看全尺寸。" />
    </figcaption>
  </figure>;
}
