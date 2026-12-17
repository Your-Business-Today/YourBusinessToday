import type { MorningBrief } from '$lib/data/morningBrief/morningBrief';
import { describeApprovals, describeDeadlines, describeMoney, describePeopleOff, describeUnread } from './describeMorningBriefParts';

const sectionBreak = [''];

function partOrNothing<Part>(part: Part | null, describe: (present: Part) => string[]): string[] {
	if (part === null) return [];
	return [...describe(part), ...sectionBreak];
}

/**
 * The brief as the connector gives it: the reading itself, with no words of YBT's own beyond the headings. The reader's
 * Claude puts it into words; parts whose module is off, or not the reader's to use, are not there at all.
 */
export function describeMorningBrief(brief: MorningBrief, origin: string): string {
	const opening = `# Morning brief for ${brief.organisationName}, ${brief.today}`;
	const guidance = 'A reading of the records the company keeps, nothing written by an AI model. Put it into words for the reader, money and approvals first.';
	return [
		opening,
		guidance,
		...sectionBreak,
		...partOrNothing(brief.money, describeMoney),
		...partOrNothing(brief.approvals, (approvals) => describeApprovals(approvals, origin)),
		...partOrNothing(brief.deadlines, describeDeadlines),
		...partOrNothing(brief.peopleOff, describePeopleOff),
		...partOrNothing(brief.unreadRooms, (rooms) => describeUnread(rooms, origin))
	]
		.join('\n')
		.trimEnd();
}
