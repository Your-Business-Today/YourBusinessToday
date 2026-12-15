import { archiveHref } from '../jbbArchiveSite';
import { isKeptTrue } from '../labour/labourFigures';
import type { StaffNames } from '../activity/staffNames';

/** One conversation as the portal's Conversations table kept it, with who was in it and how much was said. */
export type ArchivedConversation = {
	conversationId: string;
	title: string;
	members: string;
	isGroup: boolean;
	startedBy: string;
	startedAt: string;
	lastMessageAt: string;
	messageCount: number;
	href: string;
};

/** The conversation tables as the export kept them. */
export type KeptConversations = {
	conversations: Record<string, string>[];
	members: Record<string, string>[];
	messages: Record<string, string>[];
};

const nameBreak = ', ';

/** Every conversation, the latest spoken in first, as the portal's list ordered them. */
export function conversationsOf(kept: KeptConversations, staffNames: StaffNames): ArchivedConversation[] {
	const membersOf = groupedBy(kept.members, (fields) => staffNames(fields.MemberEmail ?? ''));
	const messageCounts = groupedBy(kept.messages, () => '');
	const conversations = kept.conversations.map((fields) => {
		const conversationId = fields.ConversationId ?? '';
		const members = (membersOf.get(conversationId) ?? []).join(nameBreak);
		return {
			conversationId,
			title: titleOf(fields.Title ?? '', members),
			members,
			isGroup: isKeptTrue(fields.IsGroup),
			startedBy: staffNames(fields.StartedByEmail ?? ''),
			startedAt: fields.StartedAt ?? '',
			lastMessageAt: fields.LastMessageAt ?? '',
			messageCount: (messageCounts.get(conversationId) ?? []).length,
			href: archiveHref(`/messages/${conversationId}`)
		};
	});
	return conversations.sort((first, second) => second.lastMessageAt.localeCompare(first.lastMessageAt));
}

function titleOf(keptTitle: string, members: string): string {
	const title = keptTitle.trim();
	return title === '' ? members : title;
}

function groupedBy(rows: Record<string, string>[], valueOf: (fields: Record<string, string>) => string): Map<string, string[]> {
	const grouped = new Map<string, string[]>();
	for (const fields of rows) {
		const conversationId = fields.ConversationId ?? '';
		grouped.set(conversationId, [...(grouped.get(conversationId) ?? []), valueOf(fields)]);
	}
	return grouped;
}
