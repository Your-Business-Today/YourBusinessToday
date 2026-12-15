import type { BadgeTone } from "$lib/components/site/badgeTones";

const familySeparator = "-";

/** A module's statuses by the numbers the portal kept them as. */
export const ManualStatuses = {
  draft: "0",
  inReview: "1",
  approved: "2",
  retired: "3",
} as const;

const statuses: Record<string, { label: string; tone: BadgeTone }> = {
  [ManualStatuses.draft]: { label: "Draft", tone: "notStarted" },
  [ManualStatuses.inReview]: { label: "In review", tone: "progress" },
  [ManualStatuses.approved]: { label: "Approved", tone: "positive" },
  [ManualStatuses.retired]: { label: "Retired", tone: "neutral" },
};

/** The families of modules by code, in the order the master and the site views grouped them. */
const familyNames: Record<string, string> = {
  GOV: "Governance",
  ROLE: "Role",
  MOB: "Pre-start and mobilisation",
  SET: "Site setup",
  RUN: "Routines",
  REP: "Reporting",
  WFL: "Workflows",
  RES: "Resources and procurement",
  STD: "Standards",
  COM: "Compliance",
  REF: "Reference",
};
const familyOrder = Object.keys(familyNames);

/** The status pill of a kept status number; the number itself where the portal had no name for it. */
export function manualStatusOf(kept: string): {
  label: string;
  tone: BadgeTone;
} {
  return statuses[kept] ?? { label: kept, tone: "neutral" };
}

/** The family a code belongs to: GOV for GOV-01. */
export function familyOf(code: string): string {
  const [family] = code.split(familySeparator);
  return family;
}

/** A family's name as its heading read; the family's own letters where the portal had no name for it. */
export const familyNameOf = (family: string): string =>
  familyNames[family] ?? family;

/** Where a family sits in the manual; an unknown family after every known one. */
export function familyPlaceOf(family: string): number {
  const place = familyOrder.indexOf(family);
  return place < 0 ? familyOrder.length : place;
}
