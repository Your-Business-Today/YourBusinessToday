import { describePickedProspect } from './pickedProspectAnswer';
import type { PickedProspect } from './pickedProspect';
import type { ScreenTurnProgress } from '../cashScreenAnswer';

/** How far one turn at the waiting cash screen got, and the territory it screens. */
export type ScreenReadForPicking = ScreenTurnProgress & { territoryName: string };

/** What picking more now did: the screen it read more of, if one waited, and the firms it picked that were never picked before. */
export type PickMoreReport = {
	screenRead: ScreenReadForPicking | null;
	newlyPickedCount: number;
	newlyPicked: PickedProspect[];
	isCompaniesHouseConfigured: boolean;
};

const startAScreen =
	'No cash screen is waiting, so no more accounts were read. Start one on a territory not screened yet ' +
	'(list_patches, then list_cash_screens and start_cash_screen), then call pick_more_prospects again.';
const companiesHouseOff = 'Companies House is not configured, so no more accounts were read: only readings already kept were picked from.';
const noScreenOnPage = 'No cash screen is waiting, so no more accounts were read: start one on a territory to find more firms.';
const findTheirEmails = 'Find their emails next: list_picked_prospects with needingEmail true.';

/** One line on the screen: how far this turn got, or that it is finished. */
export function describeScreenRead(screenRead: ScreenReadForPicking): string {
	const where = `the cash screen of ${screenRead.territoryName}`;
	if (screenRead.isFinished) return `Read the last of ${where}: all ${screenRead.companyCount} companies are read.`;
	return `Read ${screenRead.screenedThisTurn} more companies of ${where}: ${screenRead.companiesDone} of ${screenRead.companyCount} so far.`;
}

/** How many firms are new, and how far the screen got when one was read. */
function describeHeadline(report: PickMoreReport): string {
	const picked = report.newlyPickedCount === 1 ? '1 new firm picked.' : `${report.newlyPickedCount} new firms picked.`;
	if (report.screenRead === null) return picked;
	return `${picked} ${describeScreenRead(report.screenRead)}`;
}

/** What the Picked page shows after its button: the headline, and why nothing more was read when nothing was. */
export function describePickMoreOnPage(report: PickMoreReport): string {
	const headline = describeHeadline(report);
	if (!report.isCompaniesHouseConfigured) return `${headline} ${companiesHouseOff}`;
	if (report.screenRead === null) return `${headline} ${noScreenOnPage}`;
	return headline;
}

/** What a Claude is told: the screen, the new firms one to a line, and what to do next. */
export function describePickMore(report: PickMoreReport): string {
	const firms = report.newlyPicked.map(describePickedProspect);
	return [describeHeadline(report), ...firms, nextStepAfter(report)].join('\n');
}

function nextStepAfter(report: PickMoreReport): string {
	if (!report.isCompaniesHouseConfigured) return companiesHouseOff;
	const screenRead = report.screenRead;
	const isScreenStillWaiting = screenRead !== null && !screenRead.isFinished;
	const emailLine = report.newlyPickedCount > 0 ? ` ${findTheirEmails}` : '';
	if (!isScreenStillWaiting) return `${startAScreen}${emailLine}`;
	const wait = screenRead.secondsUntilMoreCalls === 0 ? '' : ` after ${screenRead.secondsUntilMoreCalls} seconds, when Companies House allows more reading`;
	return `Call pick_more_prospects again${wait} to read more of the screen and pick from it.${emailLine}`;
}
