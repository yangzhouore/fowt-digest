import researchCandidates20261227Json from "./research-candidates/2026-12-27.json";
import researchCandidates20261220Json from "./research-candidates/2026-12-20.json";
import researchCandidates20261213Json from "./research-candidates/2026-12-13.json";
import researchCandidates20261206Json from "./research-candidates/2026-12-06.json";
import researchCandidates20261129Json from "./research-candidates/2026-11-29.json";
import researchCandidates20261122Json from "./research-candidates/2026-11-22.json";
import researchCandidates20261115Json from "./research-candidates/2026-11-15.json";
import researchCandidates20261108Json from "./research-candidates/2026-11-08.json";
import researchCandidates20261101Json from "./research-candidates/2026-11-01.json";
import researchCandidates20261025Json from "./research-candidates/2026-10-25.json";
import researchCandidates20261018Json from "./research-candidates/2026-10-18.json";
import researchCandidates20261011Json from "./research-candidates/2026-10-11.json";
import researchCandidates20261004Json from "./research-candidates/2026-10-04.json";
import researchCandidates20260927Json from "./research-candidates/2026-09-27.json";
import researchCandidates20260920Json from "./research-candidates/2026-09-20.json";
import researchCandidates20260913Json from "./research-candidates/2026-09-13.json";
import researchCandidates20260906Json from "./research-candidates/2026-09-06.json";
import researchCandidates20260830Json from "./research-candidates/2026-08-30.json";
import researchCandidates20260823Json from "./research-candidates/2026-08-23.json";
import researchCandidates20260809Json from "./research-candidates/2026-08-09.json";
import researchCandidates20260802Json from "./research-candidates/2026-08-02.json";
import researchCandidates20260726Json from "./research-candidates/2026-07-26.json";
import researchCandidates20260719Json from "./research-candidates/2026-07-19.json";
import researchCandidates20260712Json from "./research-candidates/2026-07-12.json";
import researchCandidates20260705Json from "./research-candidates/2026-07-05.json";
import researchCandidates20260628Json from "./research-candidates/2026-06-28.json";
import researchCandidates20260621Json from "./research-candidates/2026-06-21.json";
import researchCandidates20260614Json from "./research-candidates/2026-06-14.json";
import researchCandidates20260607Json from "./research-candidates/2026-06-07.json";
import researchCandidates20260531Json from "./research-candidates/2026-05-31.json";
import researchCandidates20260524Json from "./research-candidates/2026-05-24.json";
import researchCandidates20260517Json from "./research-candidates/2026-05-17.json";
import researchCandidates20260510Json from "./research-candidates/2026-05-10.json";
import researchCandidates20260503Json from "./research-candidates/2026-05-03.json";
import researchCandidates20260426Json from "./research-candidates/2026-04-26.json";
import researchCandidates20260419Json from "./research-candidates/2026-04-19.json";
import researchCandidates20260412Json from "./research-candidates/2026-04-12.json";
import researchCandidates20260405Json from "./research-candidates/2026-04-05.json";

type PipelineResearchCandidatePool = {
  schemaVersion: string;
  candidateType: string;
  candidatePoolKind: "retained_historical" | "reconstructed_historical";
  candidatePoolNote: string;
  runId: string;
  sourceName: string;
  weekStart: string;
  weekEnd: string;
  generatedAt: string;
  selectionLimit: number;
  candidateCount: number;
  scoreModel: {
    id: string;
    label: string;
    description: string;
    components?: PipelineScoreModelComponent[];
  };
  candidates: PipelineResearchCandidate[];
};

type PipelineResearchCandidate = {
  candidateId: string;
  rank: number;
  selected: boolean;
  selectionReason: string;
  title: string;
  authors: string[];
  publicationSource: string | null;
  publicationType: string;
  publishedDate: string;
  doi: string | null;
  sourceUrl: string | null;
  topicTags: string[];
  classification: string | null;
  classificationConfidence: number | null;
  classificationReason: string | null;
  evidenceBasis: string[];
  selectionScore: number;
  scoreComponents: PipelineSelectionScoreComponent[];
};

type PipelineScoreModelComponent = {
  componentId: string;
  label: string;
  maxScore: number;
};

type PipelineSelectionScoreComponent = {
  componentId: string;
  label: string;
  score: number;
  maxScore: number;
  evidence: string[];
};

export type ResearchSelectionScoreComponent = {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  evidence: string[];
};
export type ResearchCandidatePool = {
  slug: string;
  dateRange: string;
  candidatePoolKind: "retained_historical" | "reconstructed_historical";
  candidatePoolNote: string;
  runId: string;
  sourceName: string;
  generatedAt: string;
  selectionLimit: number;
  candidateCount: number;
  scoreModel: {
    id: string;
    label: string;
    description: string;
    components?: PipelineScoreModelComponent[];
  };
  candidates: ResearchCandidate[];
};

export type ResearchCandidate = {
  id: string;
  rank: number;
  selected: boolean;
  selectionReason: string;
  title: string;
  authors: string[];
  publicationSource: string;
  publicationType: string;
  publicationDate: string;
  doi: string | null;
  sourceUrl: string | null;
  topicTags: string[];
  classification: string | null;
  classificationConfidence: number | null;
  classificationReason: string | null;
  evidenceBasis: string[];
  selectionScore: number;
  scoreComponents: ResearchSelectionScoreComponent[];
};

const researchCandidateJsonFiles = [
  researchCandidates20261227Json,
  researchCandidates20261220Json,
  researchCandidates20261213Json,
  researchCandidates20261206Json,
  researchCandidates20261129Json,
  researchCandidates20261122Json,
  researchCandidates20261115Json,
  researchCandidates20261108Json,
  researchCandidates20261101Json,
  researchCandidates20261025Json,
  researchCandidates20261018Json,
  researchCandidates20261011Json,
  researchCandidates20261004Json,
  researchCandidates20260927Json,
  researchCandidates20260920Json,
  researchCandidates20260913Json,
  researchCandidates20260906Json,
  researchCandidates20260830Json,
  researchCandidates20260823Json,
  researchCandidates20260809Json,
  researchCandidates20260802Json,
  researchCandidates20260726Json,
  researchCandidates20260719Json,
  researchCandidates20260712Json,
  researchCandidates20260705Json,
  researchCandidates20260628Json,
  researchCandidates20260621Json,
  researchCandidates20260614Json,
  researchCandidates20260607Json,
  researchCandidates20260531Json,
  researchCandidates20260524Json,
  researchCandidates20260517Json,
  researchCandidates20260510Json,
  researchCandidates20260503Json,
  researchCandidates20260426Json,
  researchCandidates20260419Json,
  researchCandidates20260412Json,
  researchCandidates20260405Json,
];

const researchCandidatePools = researchCandidateJsonFiles
  .map(validateResearchCandidatePool)
  .map(adaptResearchCandidatePool)
  .sort((a, b) => b.slug.localeCompare(a.slug));

export function getAllResearchCandidatePools(): ResearchCandidatePool[] {
  return researchCandidatePools;
}

export function getResearchCandidatePoolBySlug(
  slug: string,
): ResearchCandidatePool | undefined {
  return researchCandidatePools.find((pool) => pool.slug === slug);
}

export function hasResearchCandidatePool(slug: string): boolean {
  return Boolean(getResearchCandidatePoolBySlug(slug));
}

function adaptResearchCandidatePool(
  pool: PipelineResearchCandidatePool,
): ResearchCandidatePool {
  return {
    slug: pool.weekEnd,
    dateRange: formatDateRange(pool.weekStart, pool.weekEnd),
    candidatePoolKind: pool.candidatePoolKind,
    candidatePoolNote: pool.candidatePoolNote,
    runId: pool.runId,
    sourceName: pool.sourceName,
    generatedAt: pool.generatedAt,
    selectionLimit: pool.selectionLimit,
    candidateCount: pool.candidateCount,
    scoreModel: pool.scoreModel,
    candidates: pool.candidates.map(adaptResearchCandidate),
  };
}

function adaptResearchCandidate(
  candidate: PipelineResearchCandidate,
): ResearchCandidate {
  return {
    id: candidate.candidateId,
    rank: candidate.rank,
    selected: candidate.selected,
    selectionReason: selectionReasonLabel(candidate.selectionReason),
    title: candidate.title,
    authors: candidate.authors,
    publicationSource: candidate.publicationSource ?? "Unknown source",
    publicationType: publicationTypeLabel(candidate.publicationType),
    publicationDate: candidate.publishedDate,
    doi: candidate.doi,
    sourceUrl: candidate.sourceUrl,
    topicTags: candidate.topicTags,
    classification: candidate.classification,
    classificationConfidence: candidate.classificationConfidence,
    classificationReason: classificationReasonLabel(candidate.classificationReason),
    evidenceBasis: candidate.evidenceBasis,
    selectionScore: candidate.selectionScore,
    scoreComponents: candidate.scoreComponents.map((component) => ({
      id: component.componentId,
      label: component.label,
      score: component.score,
      maxScore: component.maxScore,
      evidence: component.evidence,
    })),
  };
}

function validateResearchCandidatePool(
  value: unknown,
): PipelineResearchCandidatePool {
  if (!isRecord(value)) {
    throw new Error("research candidate pool JSON must be an object");
  }
  const pool = value as Partial<PipelineResearchCandidatePool>;
  requiredString(pool.schemaVersion, "schemaVersion");
  requiredString(pool.candidateType, "candidateType");
  requiredString(pool.candidatePoolNote, "candidatePoolNote");
  if (
    pool.candidatePoolKind !== "retained_historical" &&
    pool.candidatePoolKind !== "reconstructed_historical"
  ) {
    throw new Error("research candidate pool requires valid candidatePoolKind");
  }
  requiredString(pool.runId, "runId");
  requiredString(pool.sourceName, "sourceName");
  requiredString(pool.weekStart, "weekStart");
  requiredString(pool.weekEnd, "weekEnd");
  requiredString(pool.generatedAt, "generatedAt");
  if (!isRecord(pool.scoreModel)) {
    throw new Error("research candidate pool JSON requires scoreModel");
  }
  requiredString(pool.scoreModel.id, "scoreModel.id");
  requiredString(pool.scoreModel.label, "scoreModel.label");
  requiredString(pool.scoreModel.description, "scoreModel.description");
  if (
    pool.scoreModel.components !== undefined &&
    !Array.isArray(pool.scoreModel.components)
  ) {
    throw new Error("research candidate pool scoreModel.components must be an array");
  }
  if (!Array.isArray(pool.candidates)) {
    throw new Error("research candidate pool JSON requires candidates");
  }
  if (pool.candidateCount !== pool.candidates.length) {
    throw new Error("research candidate pool candidateCount must match candidates");
  }
  pool.candidates.forEach(validateResearchCandidate);
  return pool as PipelineResearchCandidatePool;
}

function validateResearchCandidate(value: unknown): void {
  if (!isRecord(value)) {
    throw new Error("research candidate pool candidates must contain objects");
  }
  requiredString(value.candidateId, "candidates.candidateId");
  requiredString(value.title, "candidates.title");
  requiredString(value.publishedDate, "candidates.publishedDate");
  requiredString(value.publicationType, "candidates.publicationType");
  requiredString(value.selectionReason, "candidates.selectionReason");
  if (typeof value.rank !== "number" || !Number.isInteger(value.rank) || value.rank < 1) {
    throw new Error("research candidate rank must be a positive integer");
  }
  if (typeof value.selected !== "boolean") {
    throw new Error("research candidate selected must be boolean");
  }
  if (
    typeof value.selectionScore !== "number" ||
    !Number.isInteger(value.selectionScore) ||
    value.selectionScore < 0 ||
    value.selectionScore > 100
  ) {
    throw new Error("research candidate selectionScore must be an integer 0-100");
  }
  if (!Array.isArray(value.authors)) {
    throw new Error("research candidate authors must be an array");
  }
  if (!Array.isArray(value.topicTags)) {
    throw new Error("research candidate topicTags must be an array");
  }
  if (!Array.isArray(value.evidenceBasis)) {
    throw new Error("research candidate evidenceBasis must be an array");
  }
  if (!Array.isArray(value.scoreComponents)) {
    throw new Error("research candidate scoreComponents must be an array");
  }
  value.scoreComponents.forEach(validateScoreComponent);
}


function validateScoreComponent(value: unknown): void {
  if (!isRecord(value)) {
    throw new Error("research candidate scoreComponents must contain objects");
  }
  requiredString(value.componentId, "scoreComponents.componentId");
  requiredString(value.label, "scoreComponents.label");
  if (
    typeof value.score !== "number" ||
    !Number.isInteger(value.score) ||
    typeof value.maxScore !== "number" ||
    !Number.isInteger(value.maxScore) ||
    value.score < 0 ||
    value.maxScore < 1 ||
    value.score > value.maxScore
  ) {
    throw new Error("research candidate score component has invalid bounds");
  }
  if (!Array.isArray(value.evidence)) {
    throw new Error("research candidate score component evidence must be an array");
  }
}
function requiredString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`research candidate pool JSON requires ${field}`);
  }
  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function publicationTypeLabel(value: string): string {
  if (value === "journal") {
    return "Journal paper";
  }
  if (value === "conference") {
    return "Conference paper";
  }
  if (value === "preprint") {
    return "Preprint";
  }
  return "Unknown type";
}

function selectionReasonLabel(value: string): string {
  if (value === "selected_within_limit") {
    return "Selected within weekly limit";
  }
  if (value === "not_selected_below_limit") {
    return "Ranked below weekly limit";
  }
  if (value === "not_selected_not_relevant") {
    return "Not selected because classified not relevant";
  }
  return value;
}

function classificationReasonLabel(value: string | null): string | null {
  if (value === "relevant_title_fowt_phrase") {
    return "FOWT phrase in title";
  }
  if (value === "relevant_topic_fowt_phrase") {
    return "FOWT phrase in topic tags";
  }
  if (value === "relevant_title_combined_fowt_signals") {
    return "Floating and wind signals in title";
  }
  if (value === "possibly_relevant_abstract_only_fowt_phrase") {
    return "FOWT phrase in abstract";
  }
  if (value === "possibly_relevant_combined_weak_signals") {
    return "Combined floating and wind signals";
  }
  if (value === "possibly_relevant_offshore_wind_only") {
    return "Offshore wind signal only";
  }
  if (value === "not_relevant_no_fowt_signals") {
    return "No FOWT signal found";
  }
  return value;
}

function formatDateRange(start: string, end: string): string {
  return `${formatDate(start)} - ${formatDate(end)}`;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
