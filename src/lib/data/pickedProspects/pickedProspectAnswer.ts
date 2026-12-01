import { describeEmailFinding, pickedReason, type PickedProspect } from './pickedProspect';
import { prospectPicking } from './pickedProspectRules';
import { formatPounds } from '../filedFigures';

/** The band every firm on the list was picked by, as a Claude and the page both say it. */
export const pickingBand = `active limited companies in any trade with at least ${formatPounds(prospectPicking.leastCash)} cash at bank and ${prospectPicking.fewestEmployees} to ${prospectPicking.mostEmployees} staff on their latest accounts`;

export const nothingPicked = `Nothing picked yet. YBT picks ${pickingBand} each morning, from the accounts it has read.`;

export const nothingNeedingEmail = 'Every picked firm has been looked for an email already.';

export const noSuchPickedFirm = 'No picked firm has that company number: list_picked_prospects gives them.';

/** One firm as a Claude reads it: who, why it was picked, whether it is a client already, and its email. */
export function describePickedProspect(prospect: PickedProspect): string {
	const name = prospect.name === '' ? 'Name not on the register' : prospect.name;
	const address = prospect.registeredAddress === '' ? '' : `, registered at ${prospect.registeredAddress}`;
	const client = prospect.clientId === null ? '' : ` Already on the clients register as client ${prospect.clientId}.`;
	return `- ${name} (${prospect.companyNumber})${address}. ${pickedReason(prospect)}${client} Email: ${describeEmailFinding(prospect)}.`;
}

export function describePickedList(prospects: PickedProspect[], isNeedingEmailOnly: boolean): string {
	const isNothingListed = prospects.length === 0;
	if (isNothingListed) return isNeedingEmailOnly ? nothingNeedingEmail : nothingPicked;
	return prospects.map(describePickedProspect).join('\n');
}
