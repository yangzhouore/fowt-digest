"use client";

import Image from "next/image";
import { useLanguage } from "../i18n/language-context";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./technology.module.css";

const figurePath = "/editorial/industry/floating-offshore-wind-turbine-system-components.png";
const alt = {
  en: "A floating wind turbine with labelled blades, nacelle, tower, platform, mooring lines, seabed anchors and a dynamic cable with buoyancy modules. Arrows mark wind, waves and current.",
  zh: "浮式风机示意图，标注叶片、机舱、塔架、浮式平台、系泊线、海床锚以及带浮力模块的动态海缆。箭头标示风、海浪和海流。",
};

export function TurbineSystemImage({ sizes }: { sizes: string }) {
  const { language } = useLanguage();

  return <Image src={figurePath} width={1448} height={1086} sizes={sizes} alt={alt[language]} />;
}

export function TurbineOverviewFigure() {
  const { language } = useLanguage();

  return <figure className={`${styles.reference} ${styles.overview}`} aria-labelledby="turbine-overview-heading">
    <h2 id="turbine-overview-heading"><Copy en="Floating turbine and its main components" zh="浮式风机及其主要部件" /></h2>
    <a className={styles.overviewImage} href={figurePath} aria-label={language === "zh" ? "查看全尺寸示意图" : "Open full-size illustration"}>
      <TurbineSystemImage sizes="(max-width: 959px) calc(100vw - 64px), (max-width: 1328px) calc(100vw - 300px), 1040px" />
    </a>
    <figcaption className={styles.caption}>
      <Copy en="User-supplied AI-generated illustration. Conceptual view, not to scale. Select the image to open it at full size." zh="用户提供的 AI 生成插图。概念示意图，未按比例绘制。选择图片可查看全尺寸。" />
    </figcaption>
  </figure>;
}
