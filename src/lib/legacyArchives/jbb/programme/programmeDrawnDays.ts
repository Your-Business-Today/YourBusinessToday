import type { ProgrammeBaselineTask } from './programmeBaselines';
import type { ProgrammeTask } from './programmeTasks';
import type { ProgrammeVariationRow } from './programmeVariations';
import type { ProgrammeExtensionRow } from './programmeExtensions';

/** Every day the Gantt draws a bar to or from, so the ruler spans them all and nothing falls off its end. */
export function drawnDaysOf(tasks: ProgrammeTask[], baselineTasks: ProgrammeBaselineTask[], variationRows: ProgrammeVariationRow[], extensionRows: ProgrammeExtensionRow[]): string[] {
	const taskDays = tasks.flatMap((task) => [task.plannedStart, task.plannedEnd]);
	const baselineDays = baselineTasks.flatMap((baselined) => [baselined.plannedStart, baselined.plannedEnd]);
	const pushEnds = variationRows.flatMap((row) => row.pushes.map((push) => push.end));
	const claimedEnds = extensionRows.flatMap((row) => (row.claimedTo === null ? [] : [row.claimedTo]));
	return [...taskDays, ...baselineDays, ...pushEnds, ...claimedEnds];
}
