import { describe, expect, it } from 'vitest';
import { salesScoreboardOf } from '$lib/data/salesScoreboard/salesScoreboard';
import { scoreboardEmailOf } from './scoreboardEmail';

const week = { monday: '2026-11-30', sunday: '2026-12-06', startsAt: '2026-11-30T00:00:00.000Z', endsAt: '2026-12-07T00:00:00.000Z' };
const quiet = { week: 0, toDate: 0 };
const counts = { picked: { week: 4, toDate: 18 }, sent: { week: 0, toDate: 3 }, replied: quiet, answered: quiet, booked: quiet, held: quiet };

describe('the scoreboard email', () => {
	const email = scoreboardEmailOf(salesScoreboardOf(week, counts, { week: 250, toDate: 1250.5 }), 'director@example.com');

	it('names the week it covers', () => {
		expect(email.subject).toBe('Sales scoreboard, 30 Nov 2026 to 6 Dec 2026');
	});

	it('carries every step with its numbers and owner, and marks the stalled ones', () => {
		expect(email.html).toContain('Firms picked</td><td style="padding:6px 10px;border-bottom:1px solid #ddd;font-size:14px;text-align:left;">4</td>');
		expect(email.html).toContain('The directors, approving each batch');
		expect(email.html).toContain('Stalled');
	});

	it('shows the money in pounds and pence, and links to the page', () => {
		expect(email.html).toContain('£1,250.50');
		expect(email.html).toContain('https://yourbusiness.today/clients/scoreboard');
	});
});
