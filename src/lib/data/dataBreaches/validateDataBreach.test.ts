import { describe, expect, it } from 'vitest';
import { dataBreachLimits } from './dataBreachRules';
import { validateBreachCorrection, validateBreachDecision, validateDataBreach } from './validateDataBreach';

const now = new Date('2026-12-12T12:00:00.000Z');
const breach = { foundAt: '2026-12-12T09:30', whatHappened: 'A laptop was left on a train.', whoIsAffected: 'About 40 customers' };

describe('a breach, checked against its columns', () => {
	it('reads when it was found on the UK clock', () => {
		expect(validateDataBreach(breach, now)).toEqual({ ...breach, foundAt: '2026-12-12T09:30:00.000Z' });
	});

	it('reads a moment given with its offset', () => {
		expect(validateDataBreach({ ...breach, foundAt: '2026-07-01T09:30:00+01:00' }, now)).toMatchObject({ foundAt: '2026-07-01T08:30:00.000Z' });
	});

	it('refuses a moment that is not one, or is later than now', () => {
		expect(validateDataBreach({ ...breach, foundAt: 'yesterday' }, now)).toContain('foundAt is a moment');
		expect(validateDataBreach({ ...breach, foundAt: '2026-12-12T13:00' }, now)).toContain('later than now');
	});

	it('refuses what happened when it is empty or longer than its column', () => {
		expect(validateDataBreach({ ...breach, whatHappened: '' }, now)).toContain('whatHappened');
		expect(validateDataBreach({ ...breach, whatHappened: 'x'.repeat(dataBreachLimits.longestWhatHappened + 1) }, now)).toContain('whatHappened');
	});

	it('takes a correction of words, and refuses an empty one', () => {
		expect(validateBreachCorrection({ correction: 'It was 42 customers.' })).toEqual({ correction: 'It was 42 customers.' });
		expect(validateBreachCorrection({ correction: ' ' })).toContain('correction');
	});
});

describe('a decision to tell the ICO', () => {
	const foundAt = '2026-12-12T09:30:00.000Z';

	it('keeps a decision not to report with its reason, and no time told', () => {
		expect(validateBreachDecision({ decision: 'not_reported', reason: 'The data was encrypted.' }, foundAt, now)).toEqual({ decision: 'not_reported', reason: 'The data was encrypted.', toldIcoAt: null });
	});

	it('needs when the ICO was told once it was reported, not before it was found', () => {
		expect(validateBreachDecision({ decision: 'reported', reason: 'Risk to customers.' }, foundAt, now)).toContain('toldIcoAt is a moment');
		expect(validateBreachDecision({ decision: 'reported', reason: 'Risk.', toldIcoAt: '2026-12-12T08:00' }, foundAt, now)).toContain('before the breach was found');
		expect(validateBreachDecision({ decision: 'reported', reason: 'Risk.', toldIcoAt: '2026-12-12T11:00' }, foundAt, now)).toMatchObject({ toldIcoAt: '2026-12-12T11:00:00.000Z' });
	});

	it('refuses a time told when it was not reported', () => {
		expect(validateBreachDecision({ decision: 'not_reported', reason: 'Low risk.', toldIcoAt: '2026-12-12T11:00' }, foundAt, now)).toContain('left empty');
	});
});
