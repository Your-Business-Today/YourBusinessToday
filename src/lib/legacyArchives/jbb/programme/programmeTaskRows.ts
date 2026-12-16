import { dependencyLabelOf, type ProgrammeTask, type ProgrammeTaskLink } from './programmeTasks';
import { pushesOnTask, type ProgrammePush, type ProgrammeVariationRow } from './programmeVariations';
import { slipDaysOf, type ProgrammeMovement } from './programmeMovement';
import type { ProgrammeBaselineTask } from './programmeBaselines';

/** One task's row of the Gantt: the task, how far it slipped, the pushes on it, what it follows and where the baseline held it. */
export type ProgrammeTaskRow = {
	task: ProgrammeTask;
	slipDays: number;
	pushes: ProgrammePush[];
	dependencies: string[];
	baselined: ProgrammeBaselineTask | null;
};

type TaskRowSources = {
	tasks: ProgrammeTask[];
	links: ProgrammeTaskLink[];
	baselineTasks: ProgrammeBaselineTask[];
	movement: ProgrammeMovement;
	variationRows: ProgrammeVariationRow[];
};

/** Every task's row, in the programme's order. */
export function programmeTaskRowsOf(sources: TaskRowSources): ProgrammeTaskRow[] {
	const { tasks, links, baselineTasks, movement, variationRows } = sources;
	return tasks.map((task) => {
		const { programmeTaskId } = task;
		const following = links.filter((link) => link.successorTaskId === programmeTaskId);
		return {
			task,
			slipDays: slipDaysOf(movement, programmeTaskId),
			pushes: pushesOnTask(variationRows, programmeTaskId),
			dependencies: following.map((link) => dependencyLabelOf(link, tasks)),
			baselined: baselineTasks.find((baselined) => baselined.programmeTaskId === programmeTaskId) ?? null
		};
	});
}
