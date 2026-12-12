import type { ScreenTurnProgress } from '../cashScreenAnswer';

/** How far one turn at the waiting cash screen got, and the territory it screens. */
export type ScreenReadForPicking = ScreenTurnProgress & { territoryName: string };

/** What picking more now did: the screen it read more of, if one waited, and how many firms it picked that were never picked before. */
export type PickMoreReport = {
	screenRead: ScreenReadForPicking | null;
	newlyPickedCount: number;
	isCompaniesHouseConfigured: boolean;
};

const companiesHouseOff = 'Companies House is not configured, so no more accounts were read: only readings already kept were picked from.';
const noScreenOnPage = 'No cash screen is waiting, so no more accounts were read: start one on a territory to find more firms.';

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

/** What a run of Pick more now ends by saying, on the Pipeline and to a Claude: the headline, and why nothing more was read when nothing was. */
export function describePickMoreOnPage(report: PickMoreReport): string {
	const headline = describeHeadline(report);
	if (!report.isCompaniesHouseConfigured) return `${headline} ${companiesHouseOff}`;
	if (report.screenRead === null) return `${headline} ${noScreenOnPage}`;
	return headline;
}
