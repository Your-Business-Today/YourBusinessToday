import { describeEmailFinding, pickedReason, type PickedProspect } from './pickedProspect';
import { prospectPicking } from './pickedProspectRules';
import { pickedListings, type PickedListing } from './pickedListing';
import { formatPounds } from '../filedFigures';
import { researchProgress } from '../prospectResearch/prospectFinding';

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
	const research = `Research: ${researchProgress(prospect.findingCount)}.`;
	return `- ${name} (${prospect.companyNumber})${address}. ${pickedReason(prospect)}${client} Email: ${describeEmailFinding(prospect)}. ${research}`;
}

export const nothingReadyToApproach =
	'No picked firm is waiting for an approach: each has been drafted for already, is still being researched, has no email yet, or asked to be left alone.';

export const nothingNeedingResearch = 'Every picked firm not yet sent an approach has all five findings kept.';

const nothingListed: Record<PickedListing, string> = {
	[pickedListings.all]: nothingPicked,
	[pickedListings.needingEmail]: nothingNeedingEmail,
	[pickedListings.needingResearch]: nothingNeedingResearch,
	[pickedListings.readyToApproach]: nothingReadyToApproach
};

export function describePickedList(prospects: PickedProspect[], listing: PickedListing): string {
	const isNothingListed = prospects.length === 0;
	if (isNothingListed) return nothingListed[listing];
	return prospects.map(describePickedProspect).join('\n');
}

/** What Pick more now does, in plain words: it reads the public register and uses no AI, so it costs no credits. */
export const pickMoreExplained =
	`Pick more now uses no AI and no credits: it reads more filed accounts from Companies House, the free public register, and keeps ${pickingBand}. ` +
	"A Claude finds each firm's email and drafts its approach afterwards, on the weekday run or when you ask yours.";
