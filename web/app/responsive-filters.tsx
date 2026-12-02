"use client";

import { useId, useState, type ReactNode } from "react";
import { useLanguage } from "./i18n/language-context";

export function ResponsiveFilters({ active = [], children }: {
  active?: string[];
  children: ReactNode;
}) {
  const { language } = useLanguage();
  const panelId = useId();
  const [expanded, setExpanded] = useState(false);

  return <>
    <div className="mobile-filter-summary">
      <button type="button" aria-expanded={expanded} aria-controls={panelId}
        onClick={() => setExpanded(!expanded)}>
        {language === "zh" ? "更多筛选条件" : "More filters"}
        <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      {active.length > 0 && <ul aria-label={language === "zh" ? "已启用的附加筛选条件" : "Active additional filters"}>
        {active.map((label) => <li key={label}>{label}</li>)}
      </ul>}
    </div>
    <div id={panelId} className="responsive-filter-panel" data-expanded={expanded}>
      {children}
    </div>
  </>;
}

export function MobileFilterSelect({ label, value, onChange, children }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return <label className="mobile-filter-select">
    <span>{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)}>{children}</select>
  </label>;
}
