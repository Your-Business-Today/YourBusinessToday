/** One task of a project's programme as the portal's ProgrammeTasks table kept it, its days read as yyyy-mm-dd. */
export type ProgrammeTask = {
	programmeTaskId: string;
	title: string;
	plannedStart: string;
	plannedEnd: string;
	progressPercent: number;
};

/** One dependency the portal kept between two tasks, with its lag in days. */
export type ProgrammeTaskLink = {
	programmeTaskLinkId: string;
	predecessorTaskId: string;
	successorTaskId: string;
	lagDays: number;
};

const isoDateLength = 10;

/** The day a kept moment falls on, as the export wrote it: "2026-11-13T00:00:00+00:00" is "2026-11-13". */
export function keptDayOf(kept: string | undefined): string {
	return (kept ?? '').slice(0, isoDateLength);
}

/** A task from its archived row. */
export function programmeTaskOf(fields: Record<string, string>): ProgrammeTask {
	return {
		programmeTaskId: fields.ProgrammeTaskId ?? '',
		title: fields.Title ?? '',
		plannedStart: keptDayOf(fields.PlannedStart),
		plannedEnd: keptDayOf(fields.PlannedEnd),
		progressPercent: Number(fields.ProgressPercent ?? '') || 0
	};
}

/** A dependency from its archived row. */
export function programmeTaskLinkOf(fields: Record<string, string>): ProgrammeTaskLink {
	return {
		programmeTaskLinkId: fields.ProgrammeTaskLinkId ?? '',
		predecessorTaskId: fields.PredecessorTaskId ?? '',
		successorTaskId: fields.SuccessorTaskId ?? '',
		lagDays: Number(fields.LagDays ?? '') || 0
	};
}

/** The tasks earliest start first, as the portal's Gantt listed them. */
export function inStartOrder(tasks: ProgrammeTask[]): ProgrammeTask[] {
	return [...tasks].sort((first, second) => first.plannedStart.localeCompare(second.plannedStart));
}

/** How a dependency read beside its successor: "after Scaffolding", with its lag where it had one, "after Scaffolding +2d". */
export function dependencyLabelOf(link: ProgrammeTaskLink, tasks: ProgrammeTask[]): string {
	const predecessor = tasks.find((task) => task.programmeTaskId === link.predecessorTaskId);
	const title = predecessor?.title ?? '(removed task)';
	if (link.lagDays === 0) return `after ${title}`;
	const sign = link.lagDays > 0 ? '+' : '';
	return `after ${title} ${sign}${link.lagDays}d`;
}
