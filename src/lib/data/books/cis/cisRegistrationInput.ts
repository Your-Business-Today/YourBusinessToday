import { validateIsoDate } from '$lib/data/books/isoDate';
import type { CisRegistration } from './cisRegistration';
import { cisPatterns, cisRefusals, isCisDeductionStatus } from './cisRegistrationRules';

type RegistrationFields = Record<string, unknown>;

const textOf = (fields: RegistrationFields, name: string) => String(fields[name] ?? '').trim();

function verificationRefusal(verificationNumber: string): string | null {
	if (verificationNumber === '') return null;
	return cisPatterns.verificationNumber.test(verificationNumber) ? null : cisRefusals.verificationNumberMisshapen;
}

function verifiedOnRefusal(verifiedOn: string, today: string): string | null {
	const dateRefusal = validateIsoDate('verifiedOn', verifiedOn);
	if (dateRefusal !== null) return dateRefusal;
	return verifiedOn > today ? cisRefusals.verifiedInTheFuture : null;
}

/** A subcontractor's CIS standing as given, each value checked against its column, or the first refusal naming the field. */
export function readCisRegistration(fields: RegistrationFields, today: string): CisRegistration | string {
	const uniqueTaxpayerReference = textOf(fields, 'uniqueTaxpayerReference');
	const verificationNumber = textOf(fields, 'verificationNumber');
	const deductionStatus = textOf(fields, 'deductionStatus');
	const verifiedOn = textOf(fields, 'verifiedOn');
	const isReference = cisPatterns.uniqueTaxpayerReference.test(uniqueTaxpayerReference);
	const refusals = [
		isReference ? null : cisRefusals.referenceNotTenDigits,
		verificationRefusal(verificationNumber),
		isCisDeductionStatus(deductionStatus) ? null : cisRefusals.statusNotKnown,
		verifiedOnRefusal(verifiedOn, today)
	];
	const refusal = refusals.find((found) => found !== null);
	if (refusal !== undefined) return refusal;
	return { uniqueTaxpayerReference, verificationNumber, deductionStatus: deductionStatus as CisRegistration['deductionStatus'], verifiedOn };
}
