import {
  jbbArchiveHoldingOf,
  type MadeUpExport,
} from "./madeUpJbbArchiveExport";
import type { MadeUpData } from "../standIn/madeUpData";

const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up module being revised over an approved version, which its own page shows in full. */
export const madeUpRevisedModuleId = "mu-manual-run-01";

const madeUpModule = (
  id: string,
  code: string,
  title: string,
  more: Record<string, string> = {},
) => ({
  ManualModuleId: id,
  Code: code,
  Title: title,
  Purpose: "",
  Body: "",
  PublishedBody: "",
  OwnerEmail: "office@made-up.example",
  ApproverEmail: "director@made-up.example",
  Status: "0",
  Version: "1",
  PublishedVersion: "0",
  ApprovedAt: "",
  ApprovedByEmail: "",
  NextReviewAt: "",
  IsForSiteManagers: "true",
  IsForHealthAndSafetyOfficer: "true",
  IsForForemen: "true",
  LinkedFormSlugs: "",
  LinkedStandards: "",
  ChangeSummary: "",
  SourceSections: "",
  Sequence: "1",
  UpdatedByEmail: "office@made-up.example",
  UpdatedAt: keptMoment("2026-11-01"),
  ...more,
});

/** A governance module approved for everyone, a routine being revised over its approved v1 for site managers only, and a draft. */
export const madeUpManualTables: MadeUpExport = {
  ManualModules: [
    madeUpModule("mu-manual-gov-01", "GOV-01", "Made-up how the manual works", {
      Purpose: "Made-up purpose of the manual.",
      Body: "Made-up governance text.",
      PublishedBody: "Made-up governance text.",
      Status: "2",
      PublishedVersion: "1",
      ApprovedAt: keptMoment("2026-10-01"),
      ApprovedByEmail: "director@made-up.example",
    }),
    madeUpModule(
      madeUpRevisedModuleId,
      "RUN-01",
      "Made-up daily site routine",
      {
        Body: "Made-up routine, second draft.",
        PublishedBody: "Made-up routine as the site reads it.",
        Version: "2",
        PublishedVersion: "1",
        ApprovedAt: keptMoment("2026-10-03"),
        ApprovedByEmail: "director@made-up.example",
        IsForHealthAndSafetyOfficer: "false",
        IsForForemen: "false",
        LinkedFormSlugs: "daily-diary",
        ChangeSummary: "Made-up tidier opening checks.",
      },
    ),
    madeUpModule("mu-manual-ref-01", "REF-01", "Made-up glossary draft"),
  ],
  ManualModuleVersions: [
    {
      ManualModuleVersionId: "mu-manual-version-1",
      ManualModuleId: madeUpRevisedModuleId,
      Version: "1",
      Title: "Made-up daily site routine",
      Body: "Made-up routine as the site reads it.",
      ChangeSummary: "Made-up first issue.",
      ApprovedByEmail: "director@made-up.example",
      ApprovedAt: keptMoment("2026-10-03"),
      SupersededAt: "",
    },
  ],
  ManualAcknowledgements: [
    {
      ManualAcknowledgementId: "mu-manual-ack-1",
      ManualModuleId: madeUpRevisedModuleId,
      Version: "1",
      Email: "sam@made-up.example",
      TypedName: "Made-up Sam Field",
      AcknowledgedAt: keptMoment("2026-10-04"),
    },
  ],
};

/** The archive's project keeping a made-up export of the site manual's modules, versions and acknowledgements. */
export function jbbArchiveManualHolding(): MadeUpData {
  return jbbArchiveHoldingOf(madeUpManualTables);
}
