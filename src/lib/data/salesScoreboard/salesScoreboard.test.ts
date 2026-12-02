import { describe, expect, it } from 'vitest';
import { salesScoreboardOf, type ScoreboardCounts } from './salesScoreboard';

const week = { monday: '2026-11-30', sunday: '2026-12-06', startsAt: '2026-11-30T00:00:00.000Z', endsAt: '2026-12-07T00:00:00.000Z' };

const counts: ScoreboardCounts = {
	picked: { week: 6, toDate: 18 },
	sent: { week: 0, toDate: 3 },
	replied: { week: 1, toDate: 1 },
	answered: { week: 0, toDate: 1 },
	booked: { week: 0, toDate: 0 },
	held: { week: 0, toDate: 0 }
};

describe('the Monday scoreboard', () => {
	const scoreboard = salesScoreboardOf(week, counts, { week: 0, toDate: 1000 });
	const stalledLabels = scoreboard.lines.filter((line) => line.isStalled).map((line) => line.label);

	it('lists every step of the journey in the order a sale moves, each with its owner', () => {
		expect(scoreboard.lines.map((line) => line.label)).toEqual(['Firms picked', 'Approaches sent', 'Replies', 'Questions answered', 'Meetings booked for Nigel Reilly', 'Meetings held']);
		expect(scoreboard.lines.every((line) => line.owner !== '')).toBe(true);
	});

	it('marks a step stalled when nothing moved through it while firms waited at it', () => {
		expect(stalledLabels).toContain('Approaches sent');
		expect(stalledLabels).toContain('Meetings booked for Nigel Reilly');
	});

	it('leaves a quiet step alone when nothing waits at it', () => {
		expect(stalledLabels).not.toContain('Questions answered');
		expect(stalledLabels).not.toContain('Firms picked');
	});

	it('marks a week with no meeting held as stalled', () => {
		expect(stalledLabels).toContain('Meetings held');
	});

	it('carries the money invoiced outside Jewel with its owner', () => {
		expect(scoreboard.invoiced).toEqual({ week: 0, toDate: 1000, label: 'Invoiced outside Jewel, before VAT', owner: 'Jeremy Ferendinos' });
	});
});
