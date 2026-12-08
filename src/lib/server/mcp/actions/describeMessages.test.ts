import { describe, expect, it } from 'vitest';
import { threadLines } from './describeMessages';
import { awaitingKinds, postedViaChannels } from '$lib/data/conversationTurn';
import type { ConversationMessage } from '$lib/server/conversations/messageRecord';

const james = { id: 'james', name: 'James', email: 'james@example.com' };
const jeremy = { id: 'jeremy', name: 'Jeremy', email: 'jeremy@example.com' };
const nigel = { id: 'nigel', name: 'Nigel', email: 'nigel@example.com' };
const accounts = [james, jeremy, nigel];

function askOf(accountId: string, createdAt: string): ConversationMessage {
	return {
		id: createdAt,
		goalId: null,
		taskId: 'task',
		authorAccountId: james.id,
		body: 'A question',
		isInternal: false,
		postedVia: postedViaChannels.claude,
		awaiting: { accountId, kind: awaitingKinds.person },
		askKind: null,
		pickedUpAt: null,
		createdAt
	};
}

describe('the Baton line of a thread', () => {
	it('names everyone the open asks wait on, not only the last person asked', () => {
		const messages = [askOf(jeremy.id, '2026-12-01T09:00:00Z'), askOf(nigel.id, '2026-12-02T09:00:00Z')];
		const baton = threadLines(messages, accounts).at(-1);
		expect(baton).toContain('waiting on Jeremy since');
		expect(baton).toContain('; and on Nigel since');
	});

	it('says nobody is waiting once everyone asked has answered', () => {
		const answer = { ...askOf(jeremy.id, '2026-12-02T09:00:00Z'), authorAccountId: jeremy.id, awaiting: null };
		const lines = threadLines([askOf(jeremy.id, '2026-12-01T09:00:00Z'), answer], accounts);
		expect(lines.at(-1)).toBe('Baton: nobody is waiting on anything.');
	});
});
