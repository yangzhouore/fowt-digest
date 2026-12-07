"use client";

import Image from "next/image";
import type { industryModules } from "../../data/industry/learning-modules";
import { useLanguage } from "../i18n/language-context";
import styles from "./industry-learning.module.css";

const illustrations = {
  technology: {
    file: "technology-and-system-overview",
    en: "A floating wind turbine with labelled blades, nacelle, tower, platform, mooring lines, anchors and dynamic cable.",
    zh: "浮式风机示意图，标注叶片、机舱、塔架、平台、系泊线、锚和动态海缆。",
  },
  "supply-chain": {
    file: "industry-and-supply-chain-overview",
    en: "Floating wind supply chain from components, platforms and cables through installation and maintenance.",
    zh: "浮式风电产业链示意图，涵盖部件、平台、海缆、安装和运维。",
  },
  "project-lifecycle": {
    file: "project-lifecycle-overview",
    en: "Illustrated project lifecycle from development and permitting through financing, construction, installation, operation and decommissioning.",
    zh: "项目生命周期示意图，涵盖开发、许可、融资、建造、安装、运营和退役。",
  },
  "power-market-finance": {
    file: "power-market-and-finance-overview",
    en: "Conceptual diagram linking electricity generation and markets to project revenue, investment, costs and risks.",
    zh: "概念示意图，将发电和电力市场与项目收入、投资、成本和风险联系起来。",
  },
  "country-ecosystems": {
    file: "country-ecosystems-overview",
    en: "A map highlighting the United Kingdom, Germany, Norway and China alongside industry drivers such as policy, manufacturing, finance and research.",
    zh: "地图标示英国、德国、挪威和中国，并列出政策、制造、融资和研发等产业驱动因素。",
  },
} satisfies Record<(typeof industryModules)[number]["slug"], { file: string; en: string; zh: string }>;

export function IndustryModuleImage({ module }: { module: keyof typeof illustrations }) {
  const { language } = useLanguage();
  const image = illustrations[module];

  return <Image
    className={styles.cardFigure}
    src={`/editorial/industry/${image.file}.png`}
    width={1672}
    height={941}
    sizes="(max-width: 959px) calc(100vw - 96px), (max-width: 1328px) calc(100vw - 332px), 1008px"
    alt={image[language]}
  />;
}

const countryEcosystemAlt = {
  uk: {
    en: "Conceptual offshore wind scene linking UK seabed rights, consent, CfD support, port assembly and the offshore transmission connection.",
    zh: "英国浮式风电示意图，涵盖海床权利、许可、差价合约支持、港口组装及海上输电接入。",
  },
  germany: {
    en: "Conceptual German coastal wind scene showing manufacturing, floating research, site awards, approvals and grid connection.",
    zh: "德国沿海风电示意图，涵盖制造、浮式研发、场址授予、审批及并网。",
  },
  norway: {
    en: "Conceptual Norwegian floating wind scene showing offshore electrification and separate steps for area rights, licensing, investment support and FID.",
    zh: "挪威浮式风电示意图，展示海上电气化，并区分区域权利、许可、投资支持及最终投资决策。",
  },
  china: {
    en: "Conceptual Chinese coastal wind scene showing fabrication, provincial implementation, sea-use rights, environmental approval, grid access and revenue settlement.",
    zh: "中国沿海风电示意图，展示制造、省级实施、海域使用权、环境审批、并网及收入结算。",
  },
};

export function CountryEcosystemImage({ country }: { country: keyof typeof countryEcosystemAlt }) {
  const { language } = useLanguage();
  return <Image
    className={styles.cardFigure}
    src={`/editorial/industry/country-ecosystem-${country}.png`}
    width={1672}
    height={941}
    sizes="(max-width: 959px) calc(100vw - 96px), (max-width: 1328px) calc(100vw - 332px), 1008px"
    alt={countryEcosystemAlt[country][language]}
  />;
}
