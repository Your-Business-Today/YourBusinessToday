import { formatBritishDate } from '$lib/data/britishDate';
import type { CisRegistration } from './cisRegistration';
import { cisDeductionStatusLabels } from './cisRegistrationRules';

export const noCisStatusWords = 'no CIS status, so no CIS is taken from it';

/** A subcontractor's CIS standing in a phrase: its status, when it was verified, its UTR and verification number. */
export function describeCisRegistration(registration: CisRegistration | null): string {
	if (registration === null) return noCisStatusWords;
	const { deductionStatus, verifiedOn, uniqueTaxpayerReference, verificationNumber } = registration;
	const verification = verificationNumber === '' ? '' : `, verification ${verificationNumber}`;
	return `CIS ${cisDeductionStatusLabels[deductionStatus]}, verified ${formatBritishDate(verifiedOn)}, UTR ${uniqueTaxpayerReference}${verification}`;
}

/** A subcontractor's status and the day it was verified, short enough for a table cell; empty when it has none. */
export function describeCisStatus(registration: CisRegistration | null): string {
	if (registration === null) return '';
	return `${cisDeductionStatusLabels[registration.deductionStatus]}, verified ${formatBritishDate(registration.verifiedOn)}`;
}
