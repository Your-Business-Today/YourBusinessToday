import { describeLinkSignal, linkedThroughAnother, type LinkSignal } from './linkReasons';

/** A picked firm taken to be the same business as the one being read, with why, and whether it was skipped. */
export type LinkedFirm = { companyNumber: string; name: string; signals: LinkSignal[]; isSkipped: boolean };

/** Why the firm is linked, every reason in one line. */
export function describeLinkedReasons({ signals }: LinkedFirm): string {
	if (signals.length === 0) return linkedThroughAnother;
	return signals.map(describeLinkSignal).join('; ');
}

function linkedLine(firm: LinkedFirm): string {
	const skipped = firm.isSkipped ? ' [skipped: left out of the email]' : '';
	return `- ${firm.name} (${firm.companyNumber}): ${describeLinkedReasons(firm)}${skipped}`;
}

export const oneEmailForLinkedFirms =
	'They are the same business, so one email is written regarding them all: read_prospect_research for each, name each ' +
	'company in the email, and draft it once, for one of them. No second email is drafted or sent to the others.';

/** The firms a firm is linked with as a Claude reads them, and what that means for its email. */
export function describeLinkedFirms(linked: LinkedFirm[]): string {
	if (linked.length === 0) return 'Linked companies: none.';
	return ['Linked companies:', ...linked.map(linkedLine), oneEmailForLinkedFirms].join('\n');
}

/** The names of several firms as a sentence carries them: "A", "A and B", "A, B and C". */
export function listNames(names: string[]): string {
	if (names.length <= 1) return names.join('');
	const last = names[names.length - 1];
	return `${names.slice(0, -1).join(', ')} and ${last}`;
}

/** What follows the address of an email written for linked firms: ", regarding A and B"; nothing for an email to one firm alone. */
export function describeRegarding(names: string[]): string {
	return names.length <= 1 ? '' : `, regarding ${listNames(names)}`;
}

type NamedFirm = { companyNumber: string; name: string };
type Regarded = { companyNumber: string; coveredCompanyNumbers: string[] };

/** The names of every company an email is regarding, the one it is addressed to first, read from the open firm and the firms it is linked with. */
export function regardedNames(open: NamedFirm, linked: LinkedFirm[], approach: Regarded): string[] {
	const namesByNumber = new Map([open, ...linked].map((firm) => [firm.companyNumber, firm.name]));
	return [approach.companyNumber, ...approach.coveredCompanyNumbers].map((companyNumber) => namesByNumber.get(companyNumber) ?? companyNumber);
}
