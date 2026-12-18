import type { XmlElement } from './canonicalXml';

/** What the IRheader of a CIS message carries: the PAYE reference it is filed under, the period's last day and its IRmark. */
export type IrHeaderFacts = { employerReference: string; periodEnd: string; irmark: string | null };

const element = (name: string, content: string | XmlElement[]): XmlElement => ({ name, content });

/** The PAYE reference split as HMRC keys it: the tax office number before the slash and its reference after. */
export function taxOfficeKeysOf(employerReference: string): XmlElement {
	const [taxOfficeNumber, taxOfficeReference] = employerReference.split('/');
	return element('Keys', [
		{ name: 'Key', attributes: { Type: 'TaxOfficeNumber' }, content: taxOfficeNumber },
		{ name: 'Key', attributes: { Type: 'TaxOfficeReference' }, content: taxOfficeReference }
	]);
}

/** The IRheader, with the IRmark when it has been worked out and without it while it is being worked out. */
export function irHeaderOf(facts: IrHeaderFacts): XmlElement {
	const { employerReference, periodEnd, irmark } = facts;
	const irmarkElement: XmlElement[] = irmark === null ? [] : [{ name: 'IRmark', attributes: { Type: 'generic' }, content: irmark }];
	return element('IRheader', [
		taxOfficeKeysOf(employerReference),
		element('PeriodEnd', periodEnd),
		element('DefaultCurrency', 'GBP'),
		...irmarkElement,
		element('Sender', 'Company')
	]);
}
