import { cisPatterns } from '../cisRegistrationRules';

/** The kinds of business HMRC verifies a subcontractor as (migration 0502 holds the same list). */
export const SubcontractorKind = { soleTrader: 'soletrader', partnership: 'partnership', trust: 'trust', company: 'company' } as const;
export type SubcontractorKind = (typeof SubcontractorKind)[keyof typeof SubcontractorKind];
export const subcontractorKinds: SubcontractorKind[] = Object.values(SubcontractorKind);

export const subcontractorKindLabels: Record<SubcontractorKind, string> = {
	soletrader: 'Sole trader',
	partnership: 'Partnership',
	trust: 'Trust',
	company: 'Company'
};

/** Who HMRC is asked to verify: the kind of business, its name and the references HMRC knows it by, each empty when not given. */
export type SubcontractorIdentity = {
	kind: SubcontractorKind;
	tradingName: string;
	uniqueTaxpayerReference: string;
	nationalInsuranceNumber: string;
	companyRegistrationNumber: string;
	partnershipName: string;
	partnershipUniqueTaxpayerReference: string;
};

/** The shapes HMRC's CISrequest 1.2 schema takes, as the form's patterns take them. */
export const identityPatternSources = {
	nationalInsuranceNumber: '^[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z][0-9]{6}[A-D]$',
	companyRegistrationNumber: '^([A-Z]{2}[0-9]{1,6}|[0-9]{1,8})$'
} as const;

/** The longest name HMRC takes for a subcontractor or a partnership. */
export const longestSubcontractorName = 56;

export const identityRefusals = {
	kindNotKnown: `subcontractorKind is one of ${subcontractorKinds.join(', ')}.`,
	referenceNotTenDigits: 'uniqueTaxpayerReference is the 10 digits of the subcontractor’s UTR, with no spaces.',
	nameTooLong: `HMRC takes a subcontractor's name of at most ${longestSubcontractorName} characters; shorten the supplier's name first.`,
	insuranceNumberMisshapen: 'nationalInsuranceNumber is two letters, six digits and a letter from A to D, such as AB123456C, with no spaces.',
	companyNumberMisshapen: 'companyRegistrationNumber is the Companies House number: eight digits, or two letters and up to six digits.',
	partnershipNotNamed: `A partnership is verified with the partnership's name, at most ${longestSubcontractorName} characters, and its 10 digit UTR.`
} as const;

type IdentityFields = Record<string, unknown>;

const upperTextOf = (fields: IdentityFields, name: string) => String(fields[name] ?? '').replace(/\s/g, '').toUpperCase();
const shapeRefusal = (value: string, pattern: string, refusal: string) => (value === '' || new RegExp(pattern).test(value) ? null : refusal);

function partnershipRefusal(identity: SubcontractorIdentity): string | null {
	if (identity.kind !== SubcontractorKind.partnership) return null;
	const { partnershipName, partnershipUniqueTaxpayerReference } = identity;
	const isNamed = partnershipName !== '' && partnershipName.length <= longestSubcontractorName;
	const isReferenced = cisPatterns.uniqueTaxpayerReference.test(partnershipUniqueTaxpayerReference);
	return isNamed && isReferenced ? null : identityRefusals.partnershipNotNamed;
}

/** The subcontractor to verify as given, under the supplier's name, each value checked against what HMRC takes, or the first refusal. */
export function readSubcontractorIdentity(fields: IdentityFields, tradingName: string): SubcontractorIdentity | string {
	const kind = String(fields.subcontractorKind ?? '');
	const isKnownKind = (subcontractorKinds as string[]).includes(kind);
	if (!isKnownKind) return identityRefusals.kindNotKnown;
	const identity: SubcontractorIdentity = {
		kind: kind as SubcontractorKind,
		tradingName: tradingName.trim(),
		uniqueTaxpayerReference: upperTextOf(fields, 'uniqueTaxpayerReference'),
		nationalInsuranceNumber: upperTextOf(fields, 'nationalInsuranceNumber'),
		companyRegistrationNumber: upperTextOf(fields, 'companyRegistrationNumber'),
		partnershipName: String(fields.partnershipName ?? '').trim(),
		partnershipUniqueTaxpayerReference: upperTextOf(fields, 'partnershipUniqueTaxpayerReference')
	};
	const { tradingName: name, uniqueTaxpayerReference, nationalInsuranceNumber, companyRegistrationNumber } = identity;
	const refusals = [
		cisPatterns.uniqueTaxpayerReference.test(uniqueTaxpayerReference) ? null : identityRefusals.referenceNotTenDigits,
		name.length <= longestSubcontractorName ? null : identityRefusals.nameTooLong,
		shapeRefusal(nationalInsuranceNumber, identityPatternSources.nationalInsuranceNumber, identityRefusals.insuranceNumberMisshapen),
		shapeRefusal(companyRegistrationNumber, identityPatternSources.companyRegistrationNumber, identityRefusals.companyNumberMisshapen),
		partnershipRefusal(identity)
	];
	return refusals.find((refusal) => refusal !== null) ?? identity;
}
