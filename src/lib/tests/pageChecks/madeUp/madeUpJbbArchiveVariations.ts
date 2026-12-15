import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import { overdueRfiId, requestTables } from './madeUpJbbArchiveRequests';
import type { MadeUpData } from '../standIn/madeUpData';

export const approvedVariationId = 'mu-variation-approved';
export const quotingVariationId = 'mu-variation-quoting';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpVariation = (variationId: string, number: string, title: string, more: Record<string, string>) => ({
	VariationOrderQuoteId: variationId,
	ProjectId: alderRowId,
	RequestId: '',
	Number: number,
	Reference: `VOQ-000${number}`,
	Title: title,
	Description: '',
	Status: '0',
	SelectedSubcontractorId: '',
	EstimatedValue: '',
	CreatedAt: keptDate('2026-10-03'),
	ApprovedAt: '',
	VariationRef: '',
	Value: '',
	CostCode: '',
	IssuedAt: '',
	RejectedAt: '',
	CommercialBasis: '',
	ProgrammeImpact: '',
	Exclusions: '',
	DraftLinesJson: '',
	...more
});

const madeUpDraftLines = JSON.stringify([
	{ costCode: 'MU-ROOF', description: 'Made-up roof light kerb', quantity: 2, rate: 150 }
]);

export const variationTables: MadeUpExport = {
	VariationOrderQuotes: [
		madeUpVariation(approvedVariationId, '1', 'Made-up deeper kitchen lintel', {
			RequestId: overdueRfiId,
			Status: '2',
			EstimatedValue: '900.00',
			Value: '1240.50',
			VariationRef: 'V1',
			IssuedAt: keptDate('2026-10-05'),
			ApprovedAt: keptDate('2026-10-09'),
			SelectedSubcontractorId: 'mu-sub-1',
			Description: 'Swap the made-up lintel for a deeper section.'
		}),
		madeUpVariation(quotingVariationId, '2', 'Made-up roof light kerbs', { EstimatedValue: '300.00', DraftLinesJson: madeUpDraftLines }),
		madeUpVariation('mu-variation-rejected', '3', 'Made-up garden wall', {
			Status: '3',
			EstimatedValue: '4000.00',
			IssuedAt: keptDate('2026-10-04'),
			RejectedAt: keptDate('2026-10-07')
		})
	],
	VariationOrderMessages: [
		{
			MessageId: 'mu-variation-message-1',
			VariationOrderId: approvedVariationId,
			AuthorName: 'Robin Ash',
			AuthorEmail: 'robin@made-up.example',
			Body: 'Made-up client agreed the deeper lintel.',
			PostedAt: keptDate('2026-10-08')
		}
	],
	ValuationLineItems: [
		{
			ValuationLineItemId: 'mu-valuation-line-v1',
			ProjectId: alderRowId,
			ElementType: '3',
			VariationRef: 'V1',
			CostCode: 'MU-STRUCT',
			Description: 'Made-up deeper steel lintel',
			Quantity: '1',
			Rate: '1240.50',
			DisplayOrder: '1'
		}
	],
	Subcontractors: [{ SubcontractorId: 'mu-sub-1', CompanyName: 'Made-Up Steel Ltd' }]
};

/** The archive's project keeping a made-up export with one project's variations: one approved from an RFI, one quoting and one rejected. */
export function jbbArchiveVariationsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...requestTables, ...variationTables });
}
