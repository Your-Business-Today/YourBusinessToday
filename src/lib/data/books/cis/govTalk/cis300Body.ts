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
