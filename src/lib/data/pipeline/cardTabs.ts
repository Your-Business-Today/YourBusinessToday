import type { FirmCard } from './firmCard';

/** The sections a firm's card is read in, one at a time. */
export const cardTabKeys = { email: 'email', discussion: 'discussion', financials: 'financials', summary: 'summary', references: 'references', peopleAndNotes: 'people_and_notes', changes: 'changes' } as const;

/** One tab of the card: its key, its label and the count beside it, when it has one. */
export type CardTab = { key: string; label: string; count: number | null };

/** The card's tabs in reading order, with how much each holds: messages in the email's discussion, findings kept, people and notes added, changes kept. */
export function cardTabsOf(card: Pick<FirmCard, 'discussion' | 'research' | 'people' | 'context' | 'changes'>): CardTab[] {
	const { research, discussion, people, context, changes } = card;
	const keptFindings = research.filter(({ kept }) => kept !== null);
	const messageCount = discussion.length;
	return [
		{ key: cardTabKeys.email, label: 'Email', count: null },
		{ key: cardTabKeys.discussion, label: 'Discussion', count: messageCount },
		{ key: cardTabKeys.financials, label: 'Key financials', count: null },
		{ key: cardTabKeys.summary, label: 'Summary', count: null },
		{ key: cardTabKeys.references, label: 'References', count: keptFindings.length },
		{ key: cardTabKeys.peopleAndNotes, label: 'People and notes', count: people.length + context.length },
		{ key: cardTabKeys.changes, label: 'Changes', count: changes.length }
	];
}
