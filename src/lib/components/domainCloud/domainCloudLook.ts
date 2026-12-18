import { subdomainKinds, type SubdomainKind } from '$lib/data/businessBrainDomain';
import type { DomainCloudWord } from '$lib/data/domainCloud/domainCloud';

/** The ink of each kind of area: the heart of the business warm, what supports it blue, what every business has grey. */
export const areaKindInks: Record<SubdomainKind, string> = {
	[subdomainKinds.core]: 'text-peach font-bold',
	[subdomainKinds.supporting]: 'text-action font-medium',
	[subdomainKinds.generic]: 'text-ink-subtle font-medium'
};

/** What each kind of area is called in the cloud's key. */
export const areaKindNames: Record<SubdomainKind, string> = {
	[subdomainKinds.core]: 'The heart of the business',
	[subdomainKinds.supporting]: 'What supports it',
	[subdomainKinds.generic]: 'What every business has'
};

const counted = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** What the cloud says of itself, of the thing chosen, and how much of the business it is showing. */
export const domainCloudMessages = {
	introduction: (businessName: string) =>
		`Each thing ${businessName} keeps is a word. The more things it touches, the bigger it is. Choose a word to see only what it touches.`,
	nothingKept: (businessName: string) => `No record, detail or group has been filed for ${businessName} yet, so the cloud has no words.`,
	chosenFacts: ({ touches, ruleCount, eventTitles }: DomainCloudWord) => {
		const ruling = ruleCount === 1 ? '1 rule governs it.' : `${ruleCount} rules govern it.`;
		const happenings = eventTitles.length === 0 ? '' : ` What happens to it: ${eventTitles.join(', ')}.`;
		return `Touches ${counted(touches.length, 'thing', 'things')}. ${ruling}${happenings}`;
	},
	wholeCount: (wordCount: number, areaCount: number) => `${counted(wordCount, 'thing', 'things')} across ${counted(areaCount, 'area', 'areas')}.`,
	partCount: (shownCount: number, wordCount: number) => `Showing ${shownCount} of ${counted(wordCount, 'thing', 'things')}.`
};
