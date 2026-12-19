import { describe, expect, it } from 'vitest';
import type { ArchivedCallInFull } from './archivedCall';
import { reviewWeekOf } from './reviewWeek';
import { weeklyCallReview } from './weeklyCallReview';

const said = 'User: Hello, I would like to leave a message please.';

function keptCall(id: string, startedAt: string, details: Record<string, unknown>, transcript = said): ArchivedCallInFull {
	return { id, lineCode: '2041', lineName: 'Harbour Lane', caller: '+447700900901', startedAt, endedAt: null, endedReason: 'customer-ended-call', summary: `Call ${id}.`, details, transcript };
}

const week = reviewWeekOf('2026-11-30');
const calls = [
	keptCall('late', '2026-12-04T10:00:00Z', { asked_for: 'Frank', action_needed: 'Call back' }),
	keptCall('early', '2026-11-30T09:00:00Z', { asked_for: 'Nigel', urgent: 'yes' }),
	keptCall('silent', '2026-12-01T09:00:00Z', {}, 'AI: Hello?'),
	keptCall('sales', '2026-12-02T09:00:00Z', { call_type: 'sales call', asked_for: 'Frank' }),
	keptCall('message', '2026-12-03T09:00:00Z', { action_needed: 'none' }),
	keptCall('week before', '2026-11-29T23:59:00Z', { urgent: 'yes' }),
	keptCall('week after', '2026-12-07T00:00:00Z', { urgent: 'yes' })
];
const gaps = [
	{ from: '2026-12-06T20:00:00Z', to: '2026-12-08T05:00:00Z', reason: 'The voice agent keeps only 14 days of calls' },
	{ from: '2026-11-01T00:00:00Z', to: '2026-11-02T00:00:00Z', reason: 'The voice agent keeps only 14 days of calls' }
];

describe('weeklyCallReview', () => {
	const review = weeklyCallReview(week, calls, gaps);

	it('counts only the calls of the week, Monday to Sunday', () => {
		expect(review.glance).toEqual({ calls: 5, messages: 2, putThrough: 0, silent: 1, noise: 1, urgent: 1 });
	});

	it('lists each kind of call in the order the calls came in', () => {
		expect(review.urgent.map((call) => call.id)).toEqual(['early']);
		expect(review.callBack.map((call) => call.id)).toEqual(['late']);
		expect(review.noise.map((call) => call.id)).toEqual(['sales']);
	});

	it('ranks who callers asked for by how often, ties in the order first asked', () => {
		expect(review.askedFor).toEqual([
			{ name: 'Frank', calls: 2 },
			{ name: 'Nigel', calls: 1 }
		]);
	});

	it('names only the gaps that overlap the week', () => {
		expect(review.gaps.map((gap) => gap.from)).toEqual(['2026-12-06T20:00:00Z']);
	});

	it("never carries a caller's number", () => {
		expect(JSON.stringify(review)).not.toContain('+447700900901');
	});
});
