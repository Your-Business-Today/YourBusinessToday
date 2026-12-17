import type { CisContractor } from '../cisContractor';
import type { XmlElement } from './canonicalXml';
import { irHeaderOf } from './irHeader';
import { SubcontractorKind, type SubcontractorIdentity } from './subcontractorIdentity';

const cisRequestNamespace = 'http://www.govtalk.gov.uk/taxation/CISrequest';
const verifyAction = 'verify';
const yes = 'yes';

const element = (name: string, content: string | XmlElement[]): XmlElement => ({ name, content });
const elementWhenGiven = (name: string, value: string): XmlElement[] => (value === '' ? [] : [element(name, value)]);

/** The verification request as HMRC's CISrequest 1.2 schema has it, inside its IRenvelope, with the IRmark left for the sender to add. */
export function cisVerifyEnvelopeOf(contractor: CisContractor, identity: SubcontractorIdentity, periodEnd: string, irmark: string | null): XmlElement {
	const header = irHeaderOf({ employerReference: contractor.employerReference, periodEnd, irmark });
	const contractorElement = element('Contractor', [element('UTR', contractor.uniqueTaxpayerReference), element('AOref', contractor.accountsOfficeReference)]);
	const request = element('CISrequest', [contractorElement, subcontractorElementOf(identity), element('Declaration', yes)]);
	return { name: 'IRenvelope', attributes: { xmlns: cisRequestNamespace }, content: [header, request] };
}

function subcontractorElementOf(identity: SubcontractorIdentity): XmlElement {
	const { kind, tradingName, uniqueTaxpayerReference, companyRegistrationNumber, nationalInsuranceNumber } = identity;
	return element('Subcontractor', [
		element('Action', verifyAction),
		element('Type', kind),
		element('TradingName', tradingName),
		element('UTR', uniqueTaxpayerReference),
		...elementWhenGiven('CRN', companyRegistrationNumber),
		...elementWhenGiven('NINO', nationalInsuranceNumber),
		...partnershipElementOf(identity)
	]);
}

function partnershipElementOf(identity: SubcontractorIdentity): XmlElement[] {
	if (identity.kind !== SubcontractorKind.partnership) return [];
	return [element('Partnership', [element('Name', identity.partnershipName), element('UTR', identity.partnershipUniqueTaxpayerReference)])];
}
