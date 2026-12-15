import { archiveHref } from "../jbbArchiveSite";
import {
  familyNameOf,
  familyOf,
  familyPlaceOf,
  manualStatusOf,
} from "./manualWords";
import { manualViewsForAudience, type ManualAudience } from "./manualViews";
import type { BadgeTone } from "$lib/components/site/badgeTones";

const keptTrue = "true";
const keptNone = "";
const slugSeparator = ",";

/** One module of the site manual as the office master kept it, with how many read its published version. */
export type ArchivedManualModule = {
  moduleId: string;
  code: string;
  family: string;
  familyName: string;
  title: string;
  purpose: string;
  body: string;
  publishedBody: string;
  statusNumber: string;
  statusLabel: string;
  statusTone: BadgeTone;
  version: string;
  publishedVersion: number;
  ownerEmail: string;
  approverEmail: string;
  approvedAt: string;
  approvedByEmail: string;
  nextReviewAt: string;
  audience: ManualAudience;
  viewsLine: string;
  linkedFormSlugs: string[];
  linkedStandards: string;
  changeSummary: string;
  sourceSections: string;
  acknowledgedCount: number;
  href: string;
};

/** A module from its kept row and the count of acknowledgements of its published version. */
export function archivedManualModuleOf(
  fields: Record<string, string>,
  acknowledgedCount: number,
): ArchivedManualModule {
  const moduleId = fields.ManualModuleId ?? keptNone;
  const code = fields.Code ?? keptNone;
  const status = manualStatusOf(fields.Status ?? keptNone);
  const audience = audienceOf(fields);
  return {
    moduleId,
    code,
    family: familyOf(code),
    familyName: familyNameOf(familyOf(code)),
    title: fields.Title ?? keptNone,
    purpose: fields.Purpose ?? keptNone,
    body: fields.Body ?? keptNone,
    publishedBody: fields.PublishedBody ?? keptNone,
    statusNumber: fields.Status ?? keptNone,
    statusLabel: status.label,
    statusTone: status.tone,
    version: fields.Version ?? keptNone,
    publishedVersion: Number(fields.PublishedVersion ?? "0") || 0,
    ownerEmail: fields.OwnerEmail ?? keptNone,
    approverEmail: fields.ApproverEmail ?? keptNone,
    approvedAt: fields.ApprovedAt ?? keptNone,
    approvedByEmail: fields.ApprovedByEmail ?? keptNone,
    nextReviewAt: fields.NextReviewAt ?? keptNone,
    audience,
    viewsLine: viewsLineOf(audience),
    linkedFormSlugs: (fields.LinkedFormSlugs ?? keptNone)
      .split(slugSeparator)
      .map((slug) => slug.trim())
      .filter((slug) => slug !== keptNone),
    linkedStandards: fields.LinkedStandards ?? keptNone,
    changeSummary: fields.ChangeSummary ?? keptNone,
    sourceSections: fields.SourceSections ?? keptNone,
    acknowledgedCount,
    href: archiveHref(`/manual/${moduleId}`),
  };
}

/** Modules family by family in the manual's order, then by code. */
export function modulesInManualOrder(
  modules: ArchivedManualModule[],
): ArchivedManualModule[] {
  return [...modules].sort(
    (one, other) =>
      familyPlaceOf(one.family) - familyPlaceOf(other.family) ||
      one.code.localeCompare(other.code),
  );
}

/** Modules grouped under their family's heading, in the order given. */
export function familiesOf(
  modules: ArchivedManualModule[],
): { family: string; name: string; modules: ArchivedManualModule[] }[] {
  const families = new Map<string, ArchivedManualModule[]>();
  for (const module of modules)
    families.set(module.family, [
      ...(families.get(module.family) ?? []),
      module,
    ]);
  return [...families].map(([family, inFamily]) => ({
    family,
    name: familyNameOf(family),
    modules: inFamily,
  }));
}

/** Whether a version of the module was ever approved and published to the site. */
export const hasPublishedVersion = (module: ArchivedManualModule): boolean =>
  module.publishedVersion > 0;

function audienceOf(fields: Record<string, string>): ManualAudience {
  const isFor = (column: string) =>
    (fields[column] ?? keptTrue).toLowerCase() === keptTrue;
  return {
    isForSiteManagers: isFor("IsForSiteManagers"),
    isForHealthAndSafetyOfficer: isFor("IsForHealthAndSafetyOfficer"),
    isForForemen: isFor("IsForForemen"),
  };
}

function viewsLineOf(audience: ManualAudience): string {
  const labels = manualViewsForAudience(audience).map(
    ({ shortLabel }) => shortLabel,
  );
  return labels.length === 0 ? "Office only" : labels.join(" · ");
}
