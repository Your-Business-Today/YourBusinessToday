import { formatBritishDateTime } from "$lib/data/britishDate";
import { keptDateOf } from "../requests/requestReadings";

const keptNone = "";

/** One approved version of a module, kept whole when the next superseded it. */
export type ArchivedManualVersion = {
  versionId: string;
  version: number;
  title: string;
  changeSummary: string;
  approvedByEmail: string;
  approvedAt: string;
  supersededAt: string;
  isCurrent: boolean;
  acknowledgedCount: number;
};

/** One person's acknowledgement of one version: their typed name and the time it was given. */
export type ArchivedManualAcknowledgement = {
  acknowledgementId: string;
  version: number;
  email: string;
  typedName: string;
  acknowledgedAt: string;
};

/** How many acknowledged each version of each module, by module and version. */
export function acknowledgementCountsOf(
  acknowledgements: Record<string, string>[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const fields of acknowledgements) {
    const key = versionKeyOf(
      fields.ManualModuleId ?? keptNone,
      Number(fields.Version ?? "0"),
    );
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

/** The key a module's version is counted under. */
export const versionKeyOf = (moduleId: string, version: number): string =>
  `${moduleId}#${version}`;

/** A module's approved versions, latest first, each with how many read it. */
export function versionsOfModule(
  moduleId: string,
  versions: Record<string, string>[],
  counts: Map<string, number>,
): ArchivedManualVersion[] {
  return versions
    .filter((fields) => fields.ManualModuleId === moduleId)
    .map((fields) => {
      const version = Number(fields.Version ?? "0");
      const supersededAt = fields.SupersededAt ?? keptNone;
      return {
        versionId: fields.ManualModuleVersionId ?? keptNone,
        version,
        title: fields.Title ?? keptNone,
        changeSummary: fields.ChangeSummary ?? keptNone,
        approvedByEmail: fields.ApprovedByEmail ?? keptNone,
        approvedAt: fields.ApprovedAt ?? keptNone,
        supersededAt,
        isCurrent: supersededAt === keptNone,
        acknowledgedCount: counts.get(versionKeyOf(moduleId, version)) ?? 0,
      };
    })
    .sort((one, other) => other.version - one.version);
}

/** A module's acknowledgements, latest version first, then by address. */
export function acknowledgementsOfModule(
  moduleId: string,
  acknowledgements: Record<string, string>[],
): ArchivedManualAcknowledgement[] {
  return acknowledgements
    .filter((fields) => fields.ManualModuleId === moduleId)
    .map((fields) => ({
      acknowledgementId: fields.ManualAcknowledgementId ?? keptNone,
      version: Number(fields.Version ?? "0"),
      email: fields.Email ?? keptNone,
      typedName: fields.TypedName ?? keptNone,
      acknowledgedAt: fields.AcknowledgedAt ?? keptNone,
    }))
    .sort(
      (one, other) =>
        other.version - one.version || one.email.localeCompare(other.email),
    );
}

/** When a version stopped being the one the site read: Current while it still was. */
export function supersededTextOf(version: ArchivedManualVersion): string {
  if (version.isCurrent) return "Current";
  return keptDateOf(version.supersededAt);
}

/** A moment as the acknowledgements list wrote it. */
export const acknowledgedTextOf = (
  acknowledgement: ArchivedManualAcknowledgement,
): string => formatBritishDateTime(acknowledgement.acknowledgedAt);
