import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveSalesHolding, madeUpEstimateId } from '../madeUp/madeUpJbbArchiveLeadEstimates';
import { MadeUpLeadIds } from '../madeUp/madeUpJbbArchiveSalesLeads';
import type { AgreedVisit, PageAgreement } from './pageAgreement';

const leadsAddress = '/archive/jbb/sales/leads';
const leadAddress = `${leadsAddress}/${MadeUpLeadIds.fernhill}`;
const keptAsItWas = 'Each lead is kept as the portal left it, to be read and never changed; opening one is the only thing done with it.';

const salesVisit = (name: string, address: string, mustShow: string[], mustOffer: string[]): AgreedVisit => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveSalesHolding,
	mustShow,
	mustOffer,
	rowsAreOnlyRead: keptAsItWas
});

const notArrivedVisit = (address: string): AgreedVisit => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveLeadsAgreement: PageAgreement = {
	route: '/archive/jbb/sales/leads',
	agreed:
		"The portal's lead register as it kept it: the four figures, the stage chips with their counts, and each lead's reference, name, property, " +
		'the work, what found it, stage, value, owner and when it was captured, narrowed by stage, strategy and search.',
	visits: [
		salesVisit('the open leads', leadsAddress, ['£330,000', 'Won this year', 'LD-0001', 'Made-up Ada Fernhill', 'Made-up house-price strategy', 'Made-up Brook Developments', 'Inbound enquiry'], ['Search', 'LD-0001']),
		salesVisit('the won leads', `${leadsAddress}?stage=won`, ['LD-0003', 'Made-up Cara Holt', 'Won'], ['Search']),
		salesVisit('a search', `${leadsAddress}?stage=open&search=brook`, ['LD-0002', 'Made-up new build on the plot'], ['Search']),
		notArrivedVisit(leadsAddress)
	]
};

export const jbbArchiveLeadAgreement: PageAgreement = {
	route: '/archive/jbb/sales/leads/[leadId]',
	agreed: 'One lead as the portal kept it: its details and notes, its estimates, its proposals, its timeline newest first and where it stood on the ladder.',
	visits: [
		salesVisit(
			'an engaged lead',
			leadAddress,
			['Made-up Ada Fernhill', 'Engaged', 'Made-up: prefers calls after six.', 'EST-0001', '£312,000.00', 'Made-up proposal for the extension', 'Next action', 'Made-up call back with drawings'],
			['← Leads', 'EST-0001']
		)
	]
};

export const jbbArchiveEstimateAgreement: PageAgreement = {
	route: '/archive/jbb/sales/leads/[leadId]/estimates/[estimateId]',
	agreed: "One estimate as the portal kept it: its priced breakdown section by section, its details and the text its document printed.",
	visits: [
		salesVisit(
			'a submitted estimate',
			`${leadAddress}/estimates/${madeUpEstimateId}`,
			['EST-0001', 'Submitted', 'Made-up preliminaries', 'Made-up steel allowance', 'Provisional', 'Breakdown total £312,000.00', '£280,000', 'Made-up: 26 weeks on site.'],
			['Leads', 'LD-0001']
		)
	]
};

export const jbbArchivePipelineAgreement: PageAgreement = {
	route: '/archive/jbb/sales/pipeline',
	agreed:
		'The pipeline as it stood when the export was taken: every open lead in its stage, the totals and weighted values, the next action on each card, ' +
		'and the leads won, lost or parked beneath.',
	visits: [
		salesVisit('the board', '/archive/jbb/sales/pipeline', ['£392,000', '£132,800', 'Need attention', 'overdue since 5 Dec 2026', 'Made-up site walk · due 15 Dec 2026', 'Made-up went with another builder', 'Nobody parked.'], []),
		notArrivedVisit('/archive/jbb/sales/pipeline')
	]
};

/** The lead register, a lead, an estimate and the pipeline, in the order the old portal's side bar reaches them. */
export const jbbArchiveLeadsAgreements: PageAgreement[] = [jbbArchiveLeadsAgreement, jbbArchiveLeadAgreement, jbbArchiveEstimateAgreement, jbbArchivePipelineAgreement];
