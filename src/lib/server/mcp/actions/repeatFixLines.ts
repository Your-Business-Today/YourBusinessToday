import { repeatFixWindowDays } from '$lib/server/causeClasses/repeatFixes';
import type { BugCauseRow } from '$lib/server/causeClasses/bugCauseRows';
import type { FixCause } from '$lib/server/causeClasses/fixCause';

function earlierFixLine(bug: BugCauseRow): string {
	return `- "${bug.title}" (task id: ${bug.id})`;
}

/** The lines that flag a repeat FIX, naming the earlier ones; none when it is not a repeat. */
export function repeatFixLines(earlierFixes: BugCauseRow[]): string[] {
	if (earlierFixes.length === 0) return [];
	return [
		`Repeat FIX: ${earlierFixes.length} FIX task(s) on the same area were done in the last ${repeatFixWindowDays} days.`,
		...earlierFixes.map(earlierFixLine),
		'Tell the person before building: this area keeps breaking, so its cause may want redesigning rather than patching again.'
	];
}

/** The repeat flag as a paragraph after an action's answer, or nothing when it is not a repeat. */
export function repeatFixParagraph(earlierFixes: BugCauseRow[]): string {
	const lines = repeatFixLines(earlierFixes);
	if (lines.length === 0) return '';
	return `\n${lines.join('\n')}`;
}

/** What read_task says of a FIX's cause: its class, and the earlier FIX tasks on its area; nothing for any other task. */
export function fixCauseLines(fixCause: FixCause | null): string[] {
	if (fixCause === null) return [];
	const { causeClassName, earlierFixes } = fixCause;
	const classLine = causeClassName === null ? 'Cause class: none yet — set_task_cause_class.' : `Cause class: ${causeClassName}.`;
	return [classLine, ...repeatFixLines(earlierFixes)];
}
