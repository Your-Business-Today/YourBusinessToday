import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readCisRegistration } from './cisRegistrationInput';
import { cisDeductionRates, cisDeductionStatuses, cisRefusals } from './cisRegistrationRules';
import { describeCisRegistration, noCisStatusWords } from './describeCisRegistration';

const today = '2026-12-14';
const given = { uniqueTaxpayerReference: '1234567890', verificationNumber: 'V1234567890', deductionStatus: 'net', verifiedOn: '2026-11-02' };

describe('a subcontractor’s CIS standing as typed in', () => {
	it('is kept as given', () => {
		expect(readCisRegistration(given, today)).toEqual(given);
	});

	it.each([
		['a UTR with a space', { uniqueTaxpayerReference: '12345 67890' }, cisRefusals.referenceNotTenDigits],
		['a UTR of nine digits', { uniqueTaxpayerReference: '123456789' }, cisRefusals.referenceNotTenDigits],
		['a verification number without its V', { verificationNumber: '1234567890' }, cisRefusals.verificationNumberMisshapen],
		['a status HMRC does not give', { deductionStatus: 'half' }, cisRefusals.statusNotKnown],
		['a verification not yet made', { verifiedOn: '2026-12-15' }, cisRefusals.verifiedInTheFuture],
		['a verification day not on the calendar', { verifiedOn: '2026-02-30' }, 'verifiedOn is not a day on the calendar; 2026-02-30 was given.']
	])('refuses %s, naming the field', (_case, change, refusal) => {
		expect(readCisRegistration({ ...given, ...change }, today)).toBe(refusal);
	});

	it('takes an unmatched verification number with its letters, and none at all', () => {
		expect(readCisRegistration({ ...given, deductionStatus: 'unmatched', verificationNumber: 'V1234567890AB' }, today)).toMatchObject({ verificationNumber: 'V1234567890AB' });
		expect(readCisRegistration({ ...given, verificationNumber: '' }, today)).toMatchObject({ verificationNumber: '' });
	});
});

describe('what each status takes off the labour', () => {
	it('is nothing gross, the registered rate net and the higher rate unmatched', () => {
		expect(cisDeductionRates).toEqual({ gross: 0, net: 0.2, unmatched: 0.3 });
	});
});

describe('a subcontractor’s CIS standing in words', () => {
	it('says when no status is kept, so no CIS is taken', () => {
		expect(describeCisRegistration(null)).toBe(noCisStatusWords);
	});

	it('names the status, the day verified and the references', () => {
		expect(describeCisRegistration(given as never)).toBe('CIS Net, 20%, verified 2 Nov 2026, UTR 1234567890, verification V1234567890');
	});
});

describe('0450 holds the same statuses and shapes as the door', () => {
	const migration = readFileSync('migrations/0450_books_cis_subcontractors.sql', 'utf8');

	it('allows the same statuses, UTR and verification number', () => {
		expect(migration).toContain(`deduction_status in (${cisDeductionStatuses.map((status) => `'${status}'`).join(', ')})`);
		expect(migration).toContain("unique_taxpayer_reference ~ '^[0-9]{10}$'");
		expect(migration).toContain("verification_number ~ '^V[0-9]{10}[A-Z]{0,2}$'");
	});
});
