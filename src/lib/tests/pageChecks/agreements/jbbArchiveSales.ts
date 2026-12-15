import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveSalesHolding, madeUpStrategyId } from '../madeUp/madeUpJbbArchiveSales';
import type { PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The strategies, leads, mailshots, brochures and tags are as the portal kept them; nothing is drafted, approved, sent or untagged from here.';
const strategiesAddress = '/archive/jbb/sales/strategies';
const marketingAddress = '/archive/jbb/sales/marketing';

const salesVisit = (name: string, address: string, mustShow: string[], mustOffer: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveSalesHolding,
	mustShow,
	mustOffer,
	rowsAreOnlyRead: recordsAreOnlyRead
});

const beforeArrival = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveStrategiesAgreement: PageAgreement = {
	route: '/archive/jbb/sales/strategies',
	agreed: 'The sales strategies as the portal carded them, Active first: audience, channel and area, the argument, the research and the funnel its leads made.',
	visits: [
		salesVisit('the strategies', strategiesAddress, ['Made-up homeowners about to move', 'Active', 'Made-up Chislehurst', 'Researched', '£85,000 open', 'Made-up architects', 'Draft', 'no approach plan yet'], ['Made-up homeowners about to move']),
		beforeArrival(strategiesAddress)
	]
};

export const jbbArchiveStrategyAgreement: PageAgreement = {
	route: '/archive/jbb/sales/strategies/[strategyId]',
	agreed: "One strategy as the portal showed it: its funnel, research findings, approach plan, the leads it found, its argument and the funnel's steps.",
	visits: [
		salesVisit('one strategy', `${strategiesAddress}/${madeUpStrategyId}`, ['Leads found', 'Open pipeline', 'Made-up findings with their sources.', 'Made-up letter in week one', 'LD-0001', 'Made-up Julia', 'Proposal', 'Won', 'The argument'], ['← Strategies', 'LD-0001'])
	]
};

export const jbbArchiveMarketingAgreement: PageAgreement = {
	route: '/archive/jbb/sales/marketing',
	agreed: 'Marketing as the portal kept it: the mailshots sent with whom they reached, the project brochures and the content tagged under each project.',
	visits: [
		salesVisit('the marketing records', marketingAddress, ['Made-up news from site', '42 lead(s)', '1 failed', 'Made-up Alder Row case study', 'Approved by director@made-up.example', 'Alder Row', 'Made-up roof on', 'Programme milestone, completed'], []),
		beforeArrival(marketingAddress)
	]
};
