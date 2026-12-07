import { describe, expect, it } from 'vitest';
import { openHandOffs } from './openHandOffs';
import type { TurnMessage } from './currentTurn';
import { awaitingKinds, postedViaChannels, type AwaitingKind } from './conversationTurn';

const james = 'james';
const jeremy = 'jeremy';
const nigel = 'nigel';
const pickedUpAt = '2026-12-06T10:00:00Z';

function asked(of: string, createdAt: string, kind: AwaitingKind = awaitingKinds.person): TurnMessage {
	const awaiting = { accountId: of, kind };
	return { authorAccountId: james, postedVia: postedViaChannels.claude, awaiting, pickedUpAt: null, createdAt };
}

function said(author: string, createdAt: string): TurnMessage {
	return { authorAccountId: author, postedVia: postedViaChannels.site, awaiting: null, pickedUpAt: null, createdAt };
}

describe('everyone a thread is waiting on', () => {
	it('is nobody when nothing asked is still open', () => {
		expect(openHandOffs([asked(jeremy, '2026-12-01'), said(jeremy, '2026-12-02')])).toEqual([]);
	});

	it('names both people when open asks wait on two, first asked first', () => {
		const holders = openHandOffs([asked(jeremy, '2026-12-01'), asked(nigel, '2026-12-02')]);
		expect(holders.map((holder) => holder.handOff.accountId)).toEqual([jeremy, nigel]);
	});

	it('drops the person who has answered and keeps the one who has not', () => {
		const messages = [asked(jeremy, '2026-12-01'), asked(nigel, '2026-12-02'), said(nigel, '2026-12-03')];
		expect(openHandOffs(messages).map((holder) => holder.handOff.accountId)).toEqual([jeremy]);
	});

	it('names one person once however many asks wait on them, since the first', () => {
		const holders = openHandOffs([asked(jeremy, '2026-12-01'), asked(jeremy, '2026-12-02')]);
		expect(holders).toHaveLength(1);
		expect(holders[0].since).toBe('2026-12-01');
	});

	it('keeps a person and their Claude apart', () => {
		const messages = [asked(jeremy, '2026-12-01'), asked(jeremy, '2026-12-02', awaitingKinds.claude)];
		const kinds = openHandOffs(messages).map((holder) => holder.handOff.kind);
		expect(kinds).toEqual([awaitingKinds.person, awaitingKinds.claude]);
	});

	it('is picked up only once every ask to that person has been', () => {
		const firstAsk = { ...asked(jeremy, '2026-12-01'), pickedUpAt };
		expect(openHandOffs([firstAsk, asked(jeremy, '2026-12-02')])[0].isPickedUp).toBe(false);
	});
});
