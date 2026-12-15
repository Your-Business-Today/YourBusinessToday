import { keptDateOf, keptTextOf } from "../requests/requestReadings";
import {
  hasPublishedVersion,
  type ArchivedManualModule,
} from "./archivedManualModule";
import { manualViewsForAudience } from "./manualViews";
import { ManualStatuses } from "./manualWords";

type Fact = { label: string; value: string };

/** The Controls panel of a module's page, in the order the portal laid it out. */
export function manualModuleFactsOf(module: ArchivedManualModule): Fact[] {
  const isPublished = hasPublishedVersion(module);
  return [
    { label: "Working version", value: `v${module.version}` },
    {
      label: "Published version",
      value: isPublished ? `v${module.publishedVersion}` : "Not yet",
    },
    {
      label: "Read by",
      value: isPublished ? String(module.acknowledgedCount) : "—",
    },
    { label: "Owner", value: keptTextOf(module.ownerEmail) },
    { label: "Approver", value: keptTextOf(module.approverEmail) },
    { label: "Last approved", value: lastApprovedOf(module) },
    { label: "Next review", value: keptDateOf(module.nextReviewAt) },
    { label: "Published to", value: publishedToOf(module) },
    {
      label: "Linked forms",
      value: keptTextOf(module.linkedFormSlugs.join(", ")),
    },
    { label: "Linked standards", value: keptTextOf(module.linkedStandards) },
    { label: "Source sections", value: keptTextOf(module.sourceSections) },
    { label: "Change summary", value: keptTextOf(module.changeSummary) },
  ];
}

/** The title over the module's own text: the approved text when it stands approved, else the working text. */
export function workingTextTitleOf(module: ArchivedManualModule): string {
  if (module.statusNumber === ManualStatuses.approved)
    return `Approved text — v${module.publishedVersion}`;
  return `Working text — v${module.version}`;
}

/** Whether a new version was being written over one the site already read. */
export function isBeingRevised(module: ArchivedManualModule): boolean {
  const isUnapproved =
    module.statusNumber === ManualStatuses.draft ||
    module.statusNumber === ManualStatuses.inReview;
  return hasPublishedVersion(module) && isUnapproved;
}

function lastApprovedOf(module: ArchivedManualModule): string {
  const by =
    module.approvedByEmail === "" ? "" : ` by ${module.approvedByEmail}`;
  return `${keptDateOf(module.approvedAt)}${by}`;
}

function publishedToOf(module: ArchivedManualModule): string {
  const labels = manualViewsForAudience(module.audience).map(
    ({ label }) => label,
  );
  return labels.length === 0 ? "The office master only" : labels.join(", ");
}
