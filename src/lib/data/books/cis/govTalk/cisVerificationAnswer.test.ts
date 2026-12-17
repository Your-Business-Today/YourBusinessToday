import { describe, expect, it } from 'vitest';
import { registrationFromCisResponse } from './cisVerificationAnswer';

const responseOf = (subcontractor: string) =>
	'<IRenvelope xmlns="http://www.govtalk.gov.uk/taxation/CISresponse"><CISresponse><Contractor><UTR>2325648152</UTR><AOref>123PP87654321</AOref></Contractor>' +
	`<Subcontractor><TradingName>Foundations</TradingName>${subcontractor}</Subcontractor></CISresponse></IRenvelope>`;

describe("HMRC's answer to a verification", () => {
	it.each([
		['a matched subcontractor paid net', '<UTR>1234567890</UTR><Matched>matched</Matched><TaxTreatment>net</TaxTreatment><VerificationNumber>V1234567890</VerificationNumber>', 'net', 'V1234567890'],
		['a matched subcontractor paid gross', '<UTR>1234567890</UTR><Matched>matched</Matched><TaxTreatment>gross</TaxTreatment>', 'gross', ''],
		['an unmatched subcontractor', '<UTR>1234567890</UTR><Matched>unmatched</Matched><TaxTreatment>unmatched</TaxTreatment><VerificationNumber>V1234567890AB</VerificationNumber>', 'unmatched', 'V1234567890AB']
	])("keeps %s at the status HMRC gave, under the subcontractor's own UTR", (_case, subcontractor, deductionStatus, verificationNumber) => {
		const registration = registrationFromCisResponse(responseOf(subcontractor), '9999999999', '2026-12-17');
		expect(registration).toEqual({ uniqueTaxpayerReference: '1234567890', verificationNumber, deductionStatus, verifiedOn: '2026-12-17' });
	});

	it('takes the UTR sent when HMRC does not repeat it', () => {
		const registration = registrationFromCisResponse(responseOf('<Matched>matched</Matched><TaxTreatment>net</TaxTreatment>'), '1234567890', '2026-12-17');
		expect(registration).toMatchObject({ uniqueTaxpayerReference: '1234567890' });
	});

	it.each([
		['an unmatched subcontractor with no verification number', '<Matched>unmatched</Matched>', 'verification number'],
		['a matched subcontractor with no tax treatment', '<Matched>matched</Matched>', 'tax treatment']
	])('keeps nothing for %s', (_case, subcontractor, named) => {
		expect(registrationFromCisResponse(responseOf(subcontractor), '1234567890', '2026-12-17')).toContain(named);
	});
});
