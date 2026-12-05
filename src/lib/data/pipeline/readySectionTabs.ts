import { readySectionKeys, type ReadySections } from './readySections';

/** The list's two tabs, each with how many emails it holds. */
export function readySectionTabs({ linedUp, drafted }: ReadySections) {
	return [
		{ key: readySectionKeys.linedUp, label: 'Lined up', count: linedUp.length, countTone: 'positive' as const },
		{ key: readySectionKeys.drafted, label: 'Drafted', count: drafted.length }
	];
}

export const draftedPartNote = 'Drafted, not lined up: these wait here and are not sent.';

/** The line under the Lined up tab: when they go, or that nothing will. */
export function describeLinedUpPart(linedUpCount: number, nextSending: string): string {
	if (linedUpCount === 0) return 'Nothing is lined up, so nothing will be sent. Line emails up from Drafted.';
	return `Lined up to send: next sending ${nextSending}.`;
}
