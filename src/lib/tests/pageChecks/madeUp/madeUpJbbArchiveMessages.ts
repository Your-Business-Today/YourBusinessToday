import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const pm = 'pm@made-up.example';
const siteManager = 'sm@made-up.example';
const keptMoment = (time: string) => `2026-10-05T${time}:00.0000000+00:00`;

/** The made-up conversation whose page the agreements open. */
export const madeUpConversationId = 'mu-conversation-1';

const member = (memberId: string, conversationId: string, email: string) => ({ ConversationMemberId: memberId, ConversationId: conversationId, MemberEmail: email, JoinedAt: keptMoment('08:00') });

const message = (messageId: string, senderEmail: string, body: string, time: string, more: Record<string, string> = {}) => ({
	ChatMessageId: messageId,
	ConversationId: madeUpConversationId,
	SenderEmail: senderEmail,
	Body: body,
	SentAt: keptMoment(time),
	ReplyToMessageId: '',
	ImageBlobRef: '',
	ImageFileName: '',
	...more
});

const messageTables: MadeUpExport = {
	DirectoryUsers: [
		{ Email: pm, DisplayName: 'Pat Madeup' },
		{ Email: siteManager, DisplayName: 'Sam Madeup' }
	],
	Conversations: [
		{ ConversationId: madeUpConversationId, Title: '', IsGroup: 'false', StartedByEmail: pm, StartedAt: keptMoment('08:00'), LastMessageAt: keptMoment('08:20') },
		{ ConversationId: 'mu-conversation-2', Title: 'Made-up office group', IsGroup: 'true', StartedByEmail: pm, StartedAt: keptMoment('07:00'), LastMessageAt: keptMoment('07:00') }
	],
	ConversationMembers: [member('mu-member-1', madeUpConversationId, pm), member('mu-member-2', madeUpConversationId, siteManager), member('mu-member-3', 'mu-conversation-2', pm)],
	ConversationMessages: [
		message('mu-message-1', pm, 'Made-up is the skip on site?', '08:00'),
		message('mu-message-2', siteManager, 'Made-up yes, arrived this morning', '08:20', { ReplyToMessageId: 'mu-message-1', ImageBlobRef: 'chat/mu-skip.jpg', ImageFileName: 'skip.jpg' })
	],
	ConversationMessageReactions: [{ ConversationMessageReactionId: 'mu-reaction-1', ChatMessageId: 'mu-message-2', ReactorEmail: pm, Reaction: '1', ReactedAt: keptMoment('08:25') }]
};

/** The archive's project keeping a made-up export with two conversations, one with a reply, a picture and a reaction. */
export function jbbArchiveMessagesHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...messageTables });
}
