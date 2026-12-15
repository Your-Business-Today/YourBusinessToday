import { workRankOf } from "../../projects/archivedProjectWords";
import type { ArchivedProject } from "../../projects/archivedProject";
import type { ProfitFigures } from "./profitRow";

/** Which projects the Profit Summary shows: the live jobs it opened on, or every job kept. */
export type ProfitScope = "live" | "every";

/** What the Profit Summary shows of a project beside its figures. */
export type ProfitProjectName = Pick<
  ArchivedProject,
  "projectId" | "reference" | "name" | "stage" | "stageName"
>;

/** A project on the Profit Summary with its figures. */
export type ProfitProject = {
  project: ProfitProjectName;
  figures: ProfitFigures;
};

const notLiveStages: readonly string[] = ["0", "7", "9"];

/** Whether the portal's default selection held the project: neither a lead nor a finished job. */
export function isLiveJob(project: ProfitProjectName): boolean {
  return !notLiveStages.includes(project.stage);
}

/** The projects in scope, as a league table: by work-order band, best current profit first, then by name and reference. */
export function profitProjectsIn(
  scope: ProfitScope,
  rows: ProfitProject[],
): ProfitProject[] {
  const inScope =
    scope === "every" ? rows : rows.filter(({ project }) => isLiveJob(project));
  return [...inScope].sort(byLeague);
}

function byLeague(first: ProfitProject, second: ProfitProject): number {
  const { project: firstProject, figures: firstFigures } = first;
  const { project: secondProject, figures: secondFigures } = second;
  const rankGap =
    workRankOf(firstProject.stage) - workRankOf(secondProject.stage);
  if (rankGap !== 0) return rankGap;
  const profitGap = secondFigures.currentProfit - firstFigures.currentProfit;
  if (profitGap !== 0) return profitGap;
  const nameOrder = firstProject.name.localeCompare(
    secondProject.name,
    "en-GB",
  );
  if (nameOrder !== 0) return nameOrder;
  return firstProject.reference.localeCompare(secondProject.reference, "en-GB");
}
