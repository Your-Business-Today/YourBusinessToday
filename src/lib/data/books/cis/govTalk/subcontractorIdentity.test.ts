import { describe, expect, it } from 'vitest';
import { readSubcontractorIdentity } from './subcontractorIdentity';

const soleTrader = { subcontractorKind: 'soletrader', uniqueTaxpayerReference: '12345 67890', nationalInsuranceNumber: 'ab 12 34 56 c' };

describe('the subcontractor HMRC is asked to verify', () => {
	it("is read under the supplier's name with its references written as HMRC takes them", () => {
		expect(readSubcontractorIdentity(soleTrader, 'Harbour Brickwork')).toMatchObject({
			kind: 'soletrader',
			tradingName: 'Harbour Brickwork',
			uniqueTaxpayerReference: '1234567890',
			nationalInsuranceNumber: 'AB123456C'
		});
	});

	it.each([
		['a kind HMRC does not know', { ...soleTrader, subcontractorKind: 'charity' }, 'subcontractorKind'],
		['a UTR that is not ten digits', { ...soleTrader, uniqueTaxpayerReference: '12345' }, 'uniqueTaxpayerReference'],
		['a misshapen National Insurance number', { ...soleTrader, nationalInsuranceNumber: 'AB123456' }, 'nationalInsuranceNumber'],
		['a misshapen company number', { ...soleTrader, companyRegistrationNumber: 'ABC1' }, 'companyRegistrationNumber'],
		['a partnership with no partnership UTR', { ...soleTrader, subcontractorKind: 'partnership', partnershipName: 'Mark & Sons' }, 'partnership']
	])('is refused for %s', (_case, fields, named) => {
		expect(readSubcontractorIdentity(fields, 'Harbour Brickwork')).toContain(named);
	});

	it("is refused when the supplier's name is longer than HMRC takes", () => {
		expect(readSubcontractorIdentity(soleTrader, 'H'.repeat(57))).toContain('56 characters');
	});
});
