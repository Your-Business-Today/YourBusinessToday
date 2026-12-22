import { describe, expect, it } from 'vitest';
import { describeFollowUps, followUpCountRefusal, followUpStates, followUpSubject, tooSoonRefusal, waitingFollowUp, type FollowUp } from './followUp';

const firstSentAt = '2026-12-14T10:00:00Z';

function sentOn(sentAt: string): FollowUp {
	return { id: sentAt, body: 'One more thing.', state: followUpStates.sent, draftedAt: sentAt, sentAt };
}

const written: FollowUp = { id: 'written', body: 'A new idea.', state: followUpStates.drafted, draftedAt: '2026-12-20T09:00:00Z', sentAt: null };

describe('following up a firm that has not answered', () => {
	it.each([
		{ first: 'Your quotes', reply: 'Re: Your quotes' },
		{ first: 'Re: Your quotes', reply: 'Re: Your quotes' }
	])('answers "$first" under "$reply"', ({ first, reply }) => {
		expect(followUpSubject(first)).toBe(reply);
	});

	it.each([
		{ why: 'three days after the first email', followUps: [], now: '2026-12-17T10:00:00Z', isTooSoon: true },
		{ why: 'four UK days after it, though not yet at the hour', followUps: [], now: '2026-12-18T08:00:00Z', isTooSoon: false },
		{ why: 'soon after an earlier follow-up', followUps: [sentOn('2026-12-20T10:00:00Z')], now: '2026-12-22T10:00:00Z', isTooSoon: true },
		{ why: 'with a follow-up written and never sent', followUps: [written], now: '2026-12-21T10:00:00Z', isTooSoon: false }
	])('$why: too soon is $isTooSoon', ({ followUps, now, isTooSoon }) => {
		expect(tooSoonRefusal(firstSentAt, followUps, new Date(now)) !== null).toBe(isTooSoon);
	});

	it('stops at three follow-ups sent', () => {
		const two = [sentOn('2026-12-18T10:00:00Z'), sentOn('2026-12-22T10:00:00Z')];
		expect(followUpCountRefusal([...two, written])).toBeNull();
		expect(followUpCountRefusal([...two, sentOn('2026-12-29T10:00:00Z')])).toContain('3 follow-ups');
	});

	it('finds the one waiting and describes them all in order', () => {
		const followUps = [sentOn('2026-12-18T10:00:00Z'), written];
		expect(waitingFollowUp(followUps)).toBe(written);
		expect(describeFollowUps(followUps).join('\n')).toContain('Follow-up 2, written, not sent:\nA new idea.');
	});
});
