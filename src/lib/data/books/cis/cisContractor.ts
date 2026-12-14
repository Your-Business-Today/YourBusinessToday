import { cisContractorPatterns, cisReturnRefusals } from './cisReturnRules';

/** The organisation as a CIS contractor: the references HMRC knows it by, each empty until it is kept. */
export type CisContractor = { employerReference: string; accountsOfficeReference: string; uniqueTaxpayerReference: string };

export const noCisContractor: CisContractor = { employerReference: '', accountsOfficeReference: '', uniqueTaxpayerReference: '' };

type ContractorFields = Record<string, unknown>;

const textOf = (fields: ContractorFields, name: string) => String(fields[name] ?? '').trim().toUpperCase();

const shapeRefusal = (value: string, pattern: RegExp, refusal: string) => (value === '' || pattern.test(value) ? null : refusal);

/** The contractor's references as given, each checked against its column, or the first refusal naming the field. */
export function readCisContractor(fields: ContractorFields): CisContractor | string {
	const contractor = {
		employerReference: textOf(fields, 'employerReference'),
		accountsOfficeReference: textOf(fields, 'accountsOfficeReference'),
		uniqueTaxpayerReference: textOf(fields, 'uniqueTaxpayerReference')
	};
	const refusals = [
		shapeRefusal(contractor.employerReference, cisContractorPatterns.employerReference, cisReturnRefusals.employerReferenceMisshapen),
		shapeRefusal(contractor.accountsOfficeReference, cisContractorPatterns.accountsOfficeReference, cisReturnRefusals.accountsOfficeReferenceMisshapen),
		shapeRefusal(contractor.uniqueTaxpayerReference, cisContractorPatterns.uniqueTaxpayerReference, cisReturnRefusals.referenceNotTenDigits)
	];
	return refusals.find((refusal) => refusal !== null) ?? contractor;
}
