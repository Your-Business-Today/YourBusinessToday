import { describe, expect, it } from 'vitest';
import type { CisReturn } from '$lib/data/books/cis/cisReturn';
import { cis300EnvelopeOf } from '$lib/data/books/cis/govTalk/cis300Body';
import { irmarkOf } from './irmark';

const registration = { uniqueTaxpayerReference: '1234567890', verificationNumber: 'V1234567890A', deductionStatus: 'unmatched' as const, verifiedOn: '2009-04-20' };
const line = { supplierId: 's1', name: 'Foundations', registration, gross: 2000, materials: 500, labour: 1500, deduction: 450.33, paidNet: 1549.67 };
const hmrcSampleReturn = {
	taxMonth: '2009-05',
	contractor: { employerReference: '123/R229', accountsOfficeReference: '123PP87654321', uniqueTaxpayerReference: '2325648152' },
	lines: [line],
	isNil: false
} as unknown as CisReturn;
const declarations = { isEmploymentStatusConsidered: true, isEveryoneVerified: true, isInformationCorrect: true, isInactiveForSixMonths: false };

describe("HMRC's IRmark for a CIS300", () => {
	it("is the one HMRC's own valid sample monthly return carries, written as YBT writes it: a company, no NINO, no inactivity", () => {
		const envelope = cis300EnvelopeOf(hmrcSampleReturn, declarations, null);
		expect(irmarkOf(envelope)).toBe('+0qizYbkCdMH9MEUgRlR3p5Cv7w=');
	});
});
