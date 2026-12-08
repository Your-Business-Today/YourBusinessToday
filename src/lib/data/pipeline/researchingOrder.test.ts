import { describe, expect, it } from 'vitest';
import { nothingYet, type PipelineFacts } from './pipelineFacts';
import { pipelineLineOf } from './pipelineLine';
import { pipelineStages } from './pipelineStages';
import { inFitOrder, needsEmailFoundByHand } from './researchingOrder';

function researched(companyNumber: string, fit: number | null, hasEmail = false): PipelineFacts {
	return { companyNumber, pickedAt: '2026-12-03T08:00:00Z', hasEmail, ...nothingYet, findingCount: 5, fit };
}

describe('Researching, the best fit first', () => {
	it('lists the best fit first and keeps firms of no fit yet last, in the order they came', () => {
		const firms = [researched('A', null), researched('B', 2), researched('C', 5), researched('D', null)];
		expect(inFitOrder(firms).map((facts) => facts.companyNumber)).toEqual(['C', 'B', 'A', 'D']);
	});

	it('marks a strong researched firm with no email for a person to find one, as James Lewis Ltd was', () => {
		const jamesLewis = researched('05194170', 5);
		expect(needsEmailFoundByHand(jamesLewis)).toBe(true);
		expect(pipelineLineOf(jamesLewis, pipelineStages.researching)).toBe('Researched, fit 5 of 5. No email on its own pages: find one by hand.');
	});

	it('does not mark a weak fit, a firm with an email, or one still being researched', () => {
		expect(needsEmailFoundByHand(researched('B', 2))).toBe(false);
		expect(needsEmailFoundByHand(researched('C', 5, true))).toBe(false);
		expect(needsEmailFoundByHand({ ...researched('E', 5), findingCount: 3 })).toBe(false);
		expect(pipelineLineOf(researched('B', 2), pipelineStages.researching)).toBe('Researched, fit 2 of 5. No email on its own pages yet.');
	});
});
