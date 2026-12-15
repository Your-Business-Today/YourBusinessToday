import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { MadeUpLeadIds, madeUpActivities, madeUpLeads, madeUpStrategies } from './madeUpJbbArchiveSalesLeads';
import type { MadeUpData } from '../standIn/madeUpData';

/** The made-up estimate the lead page links to. */
export const madeUpEstimateId = 'mu-estimate-1';

const madeUpLine = (lineId: string, section: string, sectionOrder: string, isProvisional: string, description: string, total: string) => ({
	LineId: lineId,
	EstimateId: madeUpEstimateId,
	Section: section,
	SectionOrder: sectionOrder,
	SectionProvisional: isProvisional,
	CostCode: '',
	Description: description,
	Quantity: '1.0000',
	Unit: 'item',
	UnitPrice: total,
	Total: total,
	SortOrder: '1'
});

const salesTables: MadeUpExport = {
	Leads: madeUpLeads,
	SalesStrategies: madeUpStrategies,
	LeadActivities: madeUpActivities,
	LeadEstimates: [
		{
			EstimateId: madeUpEstimateId,
			LeadId: MadeUpLeadIds.fernhill,
			Number: '1',
			Scope: 'Made-up rear extension and loft conversion',
			ArchitectName: 'Made-up Architects',
			PriceDueOn: '2026-12-20',
			BudgetMentioned: '280000.0000',
			Total: '312000.0000',
			Notes: '',
			Status: '2',
			StatusChangedAt: '2026-12-01T09:00:00.0000000+00:00',
			CreatedByEmail: 'sales@made-up.example',
			CreatedAt: '2026-11-26T09:00:00.0000000+00:00',
			ExecutiveSummary: 'Made-up: a two-storey rear extension with a dormer loft.',
			BuildTime: 'Made-up: 26 weeks on site.',
			Exclusions: 'Made-up: VAT and kitchens.',
			HouseModelJson: '',
			HouseModelSource: '',
			HouseModelSetAt: ''
		}
	],
	LeadEstimateLines: [
		madeUpLine('mu-line-1', 'Made-up preliminaries', '1', 'false', 'Made-up scaffold and welfare', '12000.0000'),
		madeUpLine('mu-line-2', 'Made-up structural steelwork', '2', 'true', 'Made-up steel allowance', '300000.0000')
	],
	SalesProposals: [
		{
			ProposalId: 'mu-proposal-1',
			LeadId: MadeUpLeadIds.fernhill,
			Version: '1',
			Title: 'Made-up proposal for the extension',
			BasePrice: '312000.0000',
			Status: '1',
			SentAt: '2026-12-02T09:00:00.0000000+00:00',
			AcceptedByName: '',
			DeclineReason: '',
			AcceptedClientHash: 'made-up-hash-never-shown'
		}
	]
};

/** The archive's project keeping a made-up export of four leads, their timelines, one priced estimate and one proposal. */
export function jbbArchiveSalesHolding(): MadeUpData {
	return jbbArchiveHoldingOf(salesTables);
}
