import { describe, expect, it } from 'vitest';
import { describeHeldReplies, type HeldReply } from './heldReply';

const fromAPerson: HeldReply = {
	id: 'r-1',
	fromEmail: 'sam@firm.co.uk',
	subject: 'Re: Your quotes',
	firstLine: 'Call me',
	receivedAt: '2026-12-17T09:00:00Z',
	heldBecause: 'no_approach'
};
const outOfOffice: HeldReply = { ...fromAPerson, id: 'r-2', firstLine: 'Back Monday', heldBecause: 'automatic' };

describe('the held replies in words', () => {
	it('says none is held when every reply is on its firm', () => {
		expect(describeHeldReplies([])).toContain('No reply is held');
	});

	it('lists each with its id and why it is held, the people’s replies before the automatic ones', () => {
		const lines = describeHeldReplies([outOfOffice, fromAPerson]).split('\n');
		expect(lines[0]).toBe('2 held replies. Put one on its firm with place_held_reply.');
		expect(lines[1]).toContain('r-1: from sam@firm.co.uk');
		expect(lines[1]).toContain('no approach of ours went to the sender');
		expect(lines[2]).toContain('an automatic reply');
	});
});
