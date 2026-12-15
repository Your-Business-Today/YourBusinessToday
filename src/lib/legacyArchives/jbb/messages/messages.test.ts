import { describe, expect, it } from 'vitest';
import { chatMessagesOf } from './archivedChatMessages';
import { conversationsOf } from './archivedConversations';

const staffNames = (stamp: string) => stamp.split('@')[0];

describe('the messages archive', () => {
	it('names an untitled conversation by its people and lists the latest spoken in first', () => {
		const conversations = conversationsOf(
			{
				conversations: [
					{ ConversationId: 'a', Title: '', LastMessageAt: '2026-10-01' },
					{ ConversationId: 'b', Title: 'Office', LastMessageAt: '2026-10-02' }
				],
				members: [{ ConversationId: 'a', MemberEmail: 'pat@x' }, { ConversationId: 'a', MemberEmail: 'sam@x' }],
				messages: [{ ConversationId: 'a' }, { ConversationId: 'a' }]
			},
			staffNames
		);
		expect(conversations.map(({ title }) => title)).toEqual(['Office', 'pat, sam']);
		expect(conversations[1].messageCount).toBe(2);
	});

	it('reads a thread oldest first with its replies, pictures and reactions', () => {
		const messages = chatMessagesOf(
			[
				{ ChatMessageId: 'm2', SenderEmail: 'sam@x', Body: 'yes', SentAt: '2026-10-01T09:00', ReplyToMessageId: 'm1', ImageBlobRef: 'chat/a.jpg', ImageFileName: 'a.jpg' },
				{ ChatMessageId: 'm1', SenderEmail: 'pat@x', Body: 'here?', SentAt: '2026-10-01T08:00' }
			],
			[{ ChatMessageId: 'm2', Reaction: '1', ReactorEmail: 'pat@x' }, { ChatMessageId: 'm2', Reaction: '2', ReactorEmail: 'sam@x' }],
			{ staffNames, fileIds: new Map() }
		);
		expect(messages.map(({ messageId }) => messageId)).toEqual(['m1', 'm2']);
		expect(messages[1].repliesTo).toBe('pat: here?');
		expect(messages[1].image).toEqual({ fileName: 'a.jpg', href: null });
		expect(messages[1].reactions).toBe('👍 pat · ✓ sam');
	});
});
