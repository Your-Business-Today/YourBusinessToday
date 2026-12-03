import { describe, expect, it } from 'vitest';
import { frameSectionsOf } from './frameGroups';
import { salesJourneyFrameLinks } from './salesJourneyLinks';

const waitingCounts = { pickedCount: 18, awaitingReviewCount: 3, sentCount: 9, openLeadCount: 4, clientCount: 2 };

describe('salesJourneyFrameLinks', () => {
	it('lists the numbered steps with their counts, the step needing a person marked, and the tools below', () => {
		const [sales] = frameSectionsOf(salesJourneyFrameLinks(waitingCounts));
		expect(sales.folder).toMatchObject({ label: 'Sales' });
		expect(sales.links.map(({ label, step }) => [label, step])).toEqual([
			['Picked firms', { number: 1, count: 18, isStartHere: false }],
			['Approaches to review', { number: 2, count: 3, isStartHere: true }],
			['Outbox', { number: 3, count: 9, isStartHere: false }],
			['Leads', { number: 4, count: 4, isStartHere: false }],
			['Clients', { number: 5, count: 2, isStartHere: false }]
		]);
		expect(sales.tools.map(({ label }) => label)).toEqual(['Monday scoreboard', 'Territories', 'Territory feed', 'People', 'Leaderboard']);
	});

	it('shows the steps without counts or a marker when none were read', () => {
		const [sales] = frameSectionsOf(salesJourneyFrameLinks(null));
		expect(sales.links.every(({ step }) => step?.count === null && !step.isStartHere)).toBe(true);
	});
});
