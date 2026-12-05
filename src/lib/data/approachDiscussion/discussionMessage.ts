import { discussionKinds, type DiscussionKind } from './discussionRules';
import { formatBritishDateTime } from '../britishDate';
import { postedViaChannels } from '../conversationTurn';

/** The email's wording before a rewrite took its place. */
export type ReplacedWording = { subject: string; body: string };

/** One message in the discussion on an email, as the card and a Claude read it. */
export type DiscussionMessage = {
	id: string;
	kind: DiscussionKind;
	body: string;
	isFromClaude: boolean;
	authorName: string;
	createdAt: string;
	replaced: ReplacedWording | null;
};

const whatWasDone: Record<DiscussionKind, string> = {
	[discussionKinds.said]: '',
	[discussionKinds.redrafted]: ' rewrote the email',
	[discussionKinds.ranked]: ' moved it in the ranking'
};

/** "James’s Claude", or the person's own name when they typed it on the Pipeline. */
export function describeSpeaker({ authorName, isFromClaude }: DiscussionMessage): string {
	return isFromClaude ? `${authorName}’s Claude` : authorName;
}

/** What the message did beyond being said: " rewrote the email", or nothing. */
export function describeDeed({ kind }: DiscussionMessage): string {
	return whatWasDone[kind];
}

/** True when a person had the last word on the Pipeline, so the discussion waits on a Claude to answer it. */
export function isWaitingOnClaude(messages: DiscussionMessage[]): boolean {
	const last = messages.at(-1);
	if (last === undefined) return false;
	return !last.isFromClaude;
}

/** The discussion as a Claude reads it under the email: each message on a line, the oldest first. */
export function describeDiscussion(messages: DiscussionMessage[]): string {
	if (messages.length === 0) return 'The discussion on this email: nothing said yet.';
	const lines = messages.map((message) => `- ${formatBritishDateTime(message.createdAt)}, ${describeSpeaker(message)}${describeDeed(message)}: ${message.body}`);
	const waiting = isWaitingOnClaude(messages) ? ['A person had the last word: answer it, and rewrite the email if that is what it asks.'] : [];
	return ['The discussion on this email:', ...lines, ...waiting].join('\n');
}

/** Whether the message came through the site or the connector, read from its column. */
export function isPostedByClaude(postedVia: unknown): boolean {
	return postedVia === postedViaChannels.claude;
}
