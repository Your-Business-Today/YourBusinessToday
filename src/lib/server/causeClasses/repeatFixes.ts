import { looksAlike, meaningfulWords } from '$lib/server/search/similarWords';
import { titleWithoutExemptPrefix } from '$lib/data/userStoryRule';
import { isTaskDone, parseTaskStatus } from '$lib/data/taskStatus';
import { daysBefore } from './daysBefore';
import type { BugCauseRow } from './bugCauseRows';

/** How far back a done FIX counts as the same area's last patch. */
export const repeatFixWindowDays = 14;

const branchWordBreaks = /[-_/]+/g;

/** The FIX being checked: its title, and its branch once it has one. */
export type CheckedFix = { id: string; title: string; branchName: string };

/** The FIX tasks done on the project in the window whose title or branch shares the checked FIX's area. */
export function repeatFixesOf(fix: CheckedFix, bugs: BugCauseRow[], now: Date): BugCauseRow[] {
	const windowStart = daysBefore(now, repeatFixWindowDays);
	const checkedAreas = areasOf(fix);
	return bugs.filter(
		(bug) => bug.id !== fix.id && wasDoneSince(bug, windowStart) && sharesAnArea(checkedAreas, areasOf(bug))
	);
}

function wasDoneSince(bug: BugCauseRow, windowStart: number): boolean {
	const status = parseTaskStatus(bug.status);
	if (!isTaskDone(status)) return false;
	const doneAt = Date.parse(bug.stagedAt ?? bug.createdAt);
	return doneAt >= windowStart;
}

/** The words a FIX names its area by: its title's, and its branch's once it has one. */
function areasOf(fix: { title: string; branchName: string }): string[][] {
	const titleWords = meaningfulWords(titleWithoutExemptPrefix(fix.title));
	if (fix.branchName === '') return [titleWords];
	return [titleWords, meaningfulWords(branchAsWords(fix.branchName))];
}

/** A branch read as words: "fix/invoice-total-rounding" reads "invoice total rounding". */
function branchAsWords(branchName: string): string {
	const slug = branchName.slice(branchName.indexOf('/') + 1);
	return slug.replace(branchWordBreaks, ' ');
}

function sharesAnArea(checkedAreas: string[][], otherAreas: string[][]): boolean {
	return checkedAreas.some((checked) => otherAreas.some((other) => looksAlike(checked, other)));
}
