import { taxMonthDaysOf } from '../taxMonths';
import type { CisReturn, CisReturnLine } from '../cisReturn';
import type { CisDeductionStatus } from '../cisRegistrationRules';
import type { XmlElement } from './canonicalXml';
import { irHeaderOf, type IrHeaderFacts } from './irHeader';

const cisReturnNamespace = 'http://www.govtalk.gov.uk/taxation/CISreturn';
const yes = 'yes';
export const unmatchedRate: CisDeductionStatus = 'unmatched';
const no = 'no';

/** What the person declares on sending the return, as HMRC's CIS300 asks each. */
export type CisReturnDeclarations = {
	isEmploymentStatusConsidered: boolean;
	isEveryoneVerified: boolean;
	isInformationCorrect: boolean;
	isInactiveForSixMonths: boolean;
};

/** Which returns ask a declaration: one with payments, a nil return, or every return. */
export const DeclarationAskedOf = { paid: 'paid', nil: 'nil', every: 'every' } as const;
type DeclarationAskedOf = (typeof DeclarationAskedOf)[keyof typeof DeclarationAskedOf];

/** A declaration in the words the person agrees to, which returns ask it, and whether the return cannot go without it. */
export type CisDeclaration = { name: keyof CisReturnDeclarations; words: string; askedOf: DeclarationAskedOf; isRequired: boolean };

export const cisDeclarations: CisDeclaration[] = [
	{ name: 'isEmploymentStatusConsidered', words: 'The employment status of each individual has been considered and none is an employee.', askedOf: 'paid', isRequired: true },
	{ name: 'isEveryoneVerified', words: 'Every subcontractor has been verified with HMRC where the rules require it.', askedOf: 'paid', isRequired: true },
	{ name: 'isInformationCorrect', words: 'The information given on this return is correct and complete to the best of my knowledge.', askedOf: 'every', isRequired: true },
	{ name: 'isInactiveForSixMonths', words: 'No payments will be made to subcontractors in the next six months.', askedOf: 'nil', isRequired: false }
];

/** The declarations a return asks: those of every return, and those of a nil return or of one with payments. */
export function declarationsAskedOf(isNil: boolean): CisDeclaration[] {
	const ownKind = isNil ? DeclarationAskedOf.nil : DeclarationAskedOf.paid;
	return cisDeclarations.filter((declaration) => declaration.askedOf === DeclarationAskedOf.every || declaration.askedOf === ownKind);
}

const element = (name: string, content: string | XmlElement[]): XmlElement => ({ name, content });
const pounds = (amount: number) => amount.toFixed(2);
const answer = (isYes: boolean) => (isYes ? yes : no);

/** The return as HMRC's CISreturn 1.2 schema has it, inside its IRenvelope, with the IRmark left for the sender to add. */
export function cis300EnvelopeOf(cisReturn: CisReturn, declarations: CisReturnDeclarations, irmark: string | null): XmlElement {
	const { taxMonth, contractor, lines, isNil } = cisReturn;
	const { endsOn } = taxMonthDaysOf(taxMonth);
	const header: IrHeaderFacts = { employerReference: contractor.employerReference, periodEnd: endsOn, irmark };
	const contractorElement = element('Contractor', [element('UTR', contractor.uniqueTaxpayerReference), element('AOref', contractor.accountsOfficeReference)]);
	const nilOrLines = isNil ? [element('NilReturn', yes)] : lines.map(subcontractorElementOf);
	const body = element('CISreturn', [contractorElement, ...nilOrLines, declarationsElementOf(declarations, isNil)]);
	return { name: 'IRenvelope', attributes: { xmlns: cisReturnNamespace }, content: [irHeaderOf(header), body] };
}

function subcontractorElementOf(line: CisReturnLine): XmlElement {
	const { name, registration, gross, materials, deduction } = line;
	const isUnmatched = registration?.deductionStatus === unmatchedRate;
	const identity = registration === null ? [] : [element('UTR', registration.uniqueTaxpayerReference)];
	const verification = isUnmatched && registration !== null ? [element('VerificationNumber', registration.verificationNumber)] : [];
	return element('Subcontractor', [
		element('TradingName', name),
		...(isUnmatched ? [element('UnmatchedRate', yes)] : []),
		...identity,
		...verification,
		element('TotalPayments', pounds(gross)),
		element('CostOfMaterials', pounds(materials)),
		element('TotalDeducted', pounds(deduction))
	]);
}

function declarationsElementOf(declarations: CisReturnDeclarations, isNil: boolean): XmlElement {
	const { isEmploymentStatusConsidered, isEveryoneVerified, isInactiveForSixMonths } = declarations;
	const paidDeclarations = isNil ? [] : [element('EmploymentStatus', answer(isEmploymentStatusConsidered)), element('Verification', answer(isEveryoneVerified))];
	const inactivity = isNil && isInactiveForSixMonths ? [element('Inactivity', yes)] : [];
	return element('Declarations', [...paidDeclarations, element('InformationCorrect', yes), ...inactivity]);
}
