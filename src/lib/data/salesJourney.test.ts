import { describe, expect, it } from 'vitest';
import { numberedStepTitle, salesJourneySteps, startingStepOf, type SalesJourneyCounts } from './salesJourney';

const quiet: SalesJourneyCounts = { pipelineFirmCount: 82, readyToSendCount: 0, sentCount: 9, openLeadCount: 4, clientCount: 2 };

describe('the sales journey', () => {
	it('runs in the order a sale moves, each step numbered', () => {
		expect(salesJourneySteps.map(numberedStepTitle)).toEqual(['1 Pipeline', '2 Leads', '3 Clients']);
		expect(salesJourneySteps.map(({ href }) => href)).toEqual(['/clients/pipeline', '/leads', '/clients']);
	});

	it('starts at the Pipeline when emails are ready to send', () => {
		expect(startingStepOf({ ...quiet, readyToSendCount: 3 })?.label).toBe('Pipeline');
	});

	it('marks nowhere to start when nothing waits for a person', () => {
		expect(startingStepOf(quiet)).toBeNull();
	});
});
