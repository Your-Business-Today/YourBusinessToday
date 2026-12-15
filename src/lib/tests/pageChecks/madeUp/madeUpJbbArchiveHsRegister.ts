import type { MadeUpExport } from "./madeUpJbbArchiveExport";
import { alderRowId } from "./madeUpJbbArchiveProjects";

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpRecord = (
  recordId: string,
  kind: string,
  summary: string,
  more: Record<string, string>,
) => ({
  HsRecordId: recordId,
  ProjectId: alderRowId,
  Kind: kind,
  Summary: summary,
  Severity: "0",
  Status: "0",
  AssignedToEmail: "",
  AssignedToName: "Made-up site manager",
  RaisedAt: keptDate("2026-10-05"),
  DueAt: "",
  ...more,
});

/** The made-up H&S register: two corrective actions, one observation, a comment and a photo. */
export const hsRegisterTables: MadeUpExport = {
  HsRecords: [
    madeUpRecord("mu-hs-action-1", "3", "Made-up fire plan to be updated", {
      Severity: "1",
      Status: "1",
      DueAt: keptDate("2026-10-09"),
    }),
    madeUpRecord("mu-hs-action-2", "3", "Made-up scaffold tag renewed", {
      Status: "2",
      DueAt: keptDate("2026-10-07"),
    }),
    madeUpRecord(
      "mu-hs-observation-1",
      "0",
      "Made-up trailing lead in the hall",
      { RaisedAt: keptDate("2026-10-03") },
    ),
  ],
  HsRecordComments: [
    {
      HsRecordCommentId: "mu-hs-comment-1",
      HsRecordId: "mu-hs-action-1",
      ProjectId: alderRowId,
      AuthorEmail: "officer@made-up.example",
      AuthorName: "Made-up safety officer",
      Text: "Made-up: please print the new plan.",
      PostedAt: keptDate("2026-10-07"),
    },
  ],
  HsRecordPhotos: [
    {
      HsRecordPhotoId: "mu-hs-photo-1",
      HsRecordId: "mu-hs-action-1",
      HsRecordCommentId: "mu-hs-comment-1",
      FileName: "made-up-plan.jpg",
      BlobRef: "hs-records/mu-hs-action-1/made-up-plan.jpg",
      ContentType: "image/jpeg",
      FileSizeBytes: "1024",
      ContentHash: "",
      UploadedAt: keptDate("2026-10-07"),
    },
  ],
};
