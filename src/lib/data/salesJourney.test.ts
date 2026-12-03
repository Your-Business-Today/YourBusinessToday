import { describe, expect, it } from 'vitest';
import { numberedStepTitle, salesJourneySteps, startingStepOf, type SalesJourneyCounts } from './salesJourney';

const quiet: SalesJourneyCounts = { pickedCount: 18, awaitingReviewCount: 0, sentCount: 9, openLeadCount: 4, clientCount: 2 };

describe('the sales journey', () => {
	it('runs in the order a sale moves, each step numbered', () => {
		expect(salesJourneySteps.map(numberedStepTitle)).toEqual(['1 Picked firms', '2 Approaches to review', '3 Outbox', '4 Leads', '5 Clients']);
		expect(salesJourneySteps.map(({ href }) => href)).toEqual(['/clients/picked', '/clients/approaches', '/clients/outbox', '/leads', '/clients']);
	});

	it('starts at the approaches when a batch waits for review', () => {
		expect(startingStepOf({ ...quiet, awaitingReviewCount: 3 })?.label).toBe('Approaches to review');
	});

	it('marks nowhere to start when nothing waits for a person', () => {
		expect(startingStepOf(quiet)).toBeNull();
	});
});
