import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveContractorsReportsHolding, madeUpReportId } from '../madeUp/madeUpJbbArchiveContractorsReports';
import type { PageAgreement } from './pageAgreement';

const reportsAreRead = "Each Contractor's Report is kept as the portal held it, composed from its week's records; nothing is changed, sent or printed here.";
const reportsAddress = `/archive/jbb/projects/${alderRowId}/progress/contractors-reports`;

export const jbbArchiveContractorsReportsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/progress/contractors-reports',
	agreed:
		"A project's Contractor's Reports as the portal kept them, newest first: the number, the week ending, the valuation, " +
		'who prepared it, who it was issued to, the date of issue and how many updates it carried.',
	visits: [
		{
			name: "a project's Contractor's Reports",
			address: reportsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveContractorsReportsHolding,
			mustShow: ["Alder Row: Contractor's Reports", "Contractor's Report No. 3", "Contractor's Report No. 2"],
			mustOffer: [],
			rowsAreOnlyRead: reportsAreRead
		}
	]
};

export const jbbArchiveContractorsReportAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/progress/contractors-reports/[reportId]',
	agreed:
		"One Contractor's Report as the portal would have printed it: its entered facts, then its nine sections composed from " +
		"the week's updates, RFIs, variations, instructions, building control and work orders.",
	visits: [
		{
			name: "one Contractor's Report",
			address: `${reportsAddress}/${madeUpReportId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveContractorsReportsHolding,
			mustShow: [
				"Contractor's Report No. 3",
				'Friday 13 November 2026 – Thursday 19 November 2026',
				'Made-up 5',
				'Made-up slab poured',
				'Filed by Made-up Morgan Lee — not yet approved by the office.',
				'Made-up lintel size',
				'Made-up extra rooflight',
				'Made-up first floor joists',
				'Made-up Building Control',
				'Made-up Roofing Ltd'
			],
			mustOffer: [],
			rowsAreOnlyRead: reportsAreRead
		}
	]
};
