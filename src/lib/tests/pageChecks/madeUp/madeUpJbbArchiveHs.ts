import {
  jbbArchiveHoldingOf,
  type MadeUpExport,
} from "./madeUpJbbArchiveExport";
import { alderRowId, projectTables } from "./madeUpJbbArchiveProjects";
import { hsRegisterTables } from "./madeUpJbbArchiveHsRegister";
import type { MadeUpData } from "../standIn/madeUpData";

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up site audit the H&S page links to. */
export const madeUpHsAuditId = "mu-hs-audit-1";

const madeUpAuditItem = (
  itemId: string,
  code: string,
  name: string,
  more: Record<string, string>,
) => ({
  HsAuditItemId: itemId,
  HsAuditId: madeUpHsAuditId,
  Code: code,
  Section: "1",
  DisplayOrder: code.replace(".", ""),
  Name: name,
  Comment: "",
  Rate: "10",
  Class: "",
  Minus: "0",
  TimeScale: "",
  Findings: "",
  OwnerName: "",
  DateRectified: "",
  HsRecordId: "",
  ...more,
});

const hsTables: MadeUpExport = {
  HsAudits: [
    {
      HsAuditId: madeUpHsAuditId,
      ProjectId: alderRowId,
      Number: "1",
      Status: "1",
      Type: "1",
      InspectionDate: keptDate("2026-10-05"),
      SafetyOfficerName: "Made-up safety officer",
      SiteManagerName: "Made-up site manager",
      SiteOperativeCount: "4",
      Score: "0.84",
      PreviousScore: "",
      TemplateVersion: "2026-09-15",
      IssuedAt: keptDate("2026-10-06"),
      SummaryOfWorkActivities: "Made-up first fix and roofing under way.",
      FurtherComments: "Made-up housekeeping good overall.",
    },
  ],
  HsAuditItems: [
    madeUpAuditItem(
      "mu-hs-item-1",
      "1.01",
      "Made-up construction phase plan on site",
      {},
    ),
    madeUpAuditItem("mu-hs-item-2", "1.02", "Made-up fire plan displayed", {
      Comment: "1",
      Rate: "5",
      Class: "2",
      TimeScale: "2",
      Findings: "Made-up fire plan out of date.",
      OwnerName: "Made-up site manager",
      HsRecordId: "mu-hs-action-1",
    }),
  ],
};

/** The archive's project keeping a made-up export with one issued site audit, its two corrective actions and one observation. */
export function jbbArchiveHsHolding(): MadeUpData {
  return jbbArchiveHoldingOf({
    ...projectTables,
    ...hsTables,
    ...hsRegisterTables,
  });
}
