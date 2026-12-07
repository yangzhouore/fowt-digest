import { technologyChapters } from "../../data/industry/technology-chapters";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";

export function TechnologyShortcuts({ pathname = "" }: { pathname?: string }) {
  return <IndustryChapterShortcuts
    label="Technology sections / 技术章节"
    chapters={technologyChapters}
    pathname={pathname}
  />;
}
