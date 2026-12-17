import type { CisRegistration } from '../cisRegistration';
import { cisPatterns, type CisDeductionStatus } from '../cisRegistrationRules';

const matched = 'matched';
const unmatchedStatus: CisDeductionStatus = 'unmatched';
const matchedStatuses: string[] = ['gross', 'net'];

const firstOf = (xml: string, tag: string) => new RegExp(`<(?:\\w+:)?${tag}\\b[^>]*>([^<]*)</(?:\\w+:)?${tag}>`).exec(xml)?.[1]?.trim() ?? '';

/** The status HMRC's answer gives: the tax treatment of a matched subcontractor, or the higher rate of an unmatched one. */
function deductionStatusOf(matching: string, taxTreatment: string): CisDeductionStatus | null {
	if (matching !== matched) return unmatchedStatus;
	return matchedStatuses.includes(taxTreatment) ? (taxTreatment as CisDeductionStatus) : null;
}

/**
 * The CIS standing HMRC's CISresponse gives the subcontractor, verified today, or why it cannot be kept: an unmatched
 * subcontractor needs its verification number, and every value is checked against the register's column first.
 */
export function registrationFromCisResponse(bodyXml: string, sentUniqueTaxpayerReference: string, today: string): CisRegistration | string {
	const subcontractorXml = bodyXml.slice(Math.max(bodyXml.search(/<(?:\w+:)?Subcontractor\b/), 0));
	const deductionStatus = deductionStatusOf(firstOf(subcontractorXml, 'Matched'), firstOf(subcontractorXml, 'TaxTreatment'));
	if (deductionStatus === null) return "HMRC's answer gives no tax treatment YBT knows, so no status was kept.";
	const verificationNumber = firstOf(subcontractorXml, 'VerificationNumber');
	const isVerificationKept = verificationNumber === '' ? deductionStatus !== unmatchedStatus : cisPatterns.verificationNumber.test(verificationNumber);
	if (!isVerificationKept) return "HMRC's answer has no verification number YBT can keep, so no status was kept.";
	const uniqueTaxpayerReference = firstOf(subcontractorXml, 'UTR') || sentUniqueTaxpayerReference;
	return { uniqueTaxpayerReference, verificationNumber, deductionStatus, verifiedOn: today };
}
