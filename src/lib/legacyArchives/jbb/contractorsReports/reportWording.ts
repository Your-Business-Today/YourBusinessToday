import { sentenceDayOf } from './reportDates';
import type { ApprovedVariation } from './reportRegisters';

/** The sentences the printed report used, word for word. */
export const ReportWording = {
	progressOpening: 'Works progressed during the period as set out below.',
	instructionsHeading: 'Instructions and confirmations received this period',
	noLookAhead: 'No items are planned for the coming week.',
	noDecisions: 'No decisions or instructions are outstanding.',
	decisionsOpening:
		'The following items remain open on the RFI register and are required to support continued progress. Formal responses are requested from PLG.',
	noVariations: 'No variations are outstanding.',
	variationsOpening:
		'The following variations remain at status “Issued” on the variation register and are unanswered. ' +
		'Formal response / AI is required to support the next valuation and programme update.',
	nothingToReport: 'Nothing to report.',
	noSubcontractors: 'No specialist subcontractors were on site this week.'
} as const;

/** A list in words, "a, b and c". */
export function joinedWithAnd(items: string[]): string {
	if (items.length <= 1) return items.join('');
	return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** Section 4's sentence on the variations approved in the week; '' when none was. */
export function approvedSentenceOf(approved: ApprovedVariation[]): string {
	if (approved.length === 0) return '';
	const days = new Set(approved.map((variation) => variation.day));
	if (days.size > 1) {
		const named = approved.map((variation) => `${variation.name} (${sentenceDayOf(variation.day)})`);
		return `${joinedWithAnd(named)} were approved in the period and are no longer outstanding.`;
	}
	const isOne = approved.length === 1;
	const [first] = approved;
	const names = joinedWithAnd(approved.map((variation) => variation.name));
	return `${names} ${isOne ? 'was' : 'were'} approved on ${sentenceDayOf(first.day)} and ${isOne ? 'is' : 'are'} no longer outstanding.`;
}

/** Section 1's heading, carrying the programme it reports against when one was entered. */
export function progressHeadingOf(programmeReference: string): string {
	const title = '1. Progress Against Programme';
	return programmeReference.trim() === '' ? title : `${title} — ${programmeReference.trim()}`;
}

/** Entered words as the report printed them, "Nothing to report." when blank. */
export function reportedOf(text: string): string {
	return text.trim() === '' ? ReportWording.nothingToReport : text;
}
