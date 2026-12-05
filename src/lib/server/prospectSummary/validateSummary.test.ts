import { describe, expect, it } from 'vitest';
import { readSummary } from './validateSummary';

const fields = {
	companyNumber: '4512966',
	kindOfBusiness: 'Forecourt electrical contractor',
	decisionMaker: 'Mark Billett, founder and director',
	automateFirst: 'The job pack from instruction to handover',
	cashTrend: 'falling',
	staffTrend: 'rising',
	fit: 4,
	fitReason: 'Framework work with a heavy paperwork trail and a founder who runs it.'
};

describe('reading a firm summary', () => {
	it('keeps a summary that fits, the number in register form', () => {
		expect(readSummary(fields)).toEqual({ ...fields, companyNumber: '04512966' });
	});

	it('refuses a point left empty or too long, naming it and its limit', () => {
		expect(readSummary({ ...fields, decisionMaker: '' })).toContain('decisionMaker is needed');
		expect(readSummary({ ...fields, kindOfBusiness: 'x'.repeat(81) })).toContain('kindOfBusiness is 81 characters; it holds at most 80');
		expect(readSummary({ ...fields, fitReason: 'x'.repeat(401) })).toContain('at most 400');
	});

	it('refuses a trend that is not one of the four', () => {
		expect(readSummary({ ...fields, cashTrend: 'booming' })).toContain('cashTrend is one of rising, steady, falling, not_known');
		expect(readSummary({ ...fields, staffTrend: '' })).toContain('staffTrend is one of');
	});

	it('refuses a fit outside 1 to 5 and never rounds one', () => {
		expect(readSummary({ ...fields, fit: 6 })).toContain('fit is a whole number from 1 to 5');
		expect(readSummary({ ...fields, fit: 3.5 })).toContain('fit is a whole number');
		expect(readSummary({ ...fields, fit: '4' })).toContain('fit is a whole number');
	});
});
