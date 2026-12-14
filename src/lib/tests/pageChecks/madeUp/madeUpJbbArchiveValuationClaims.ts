import { alderRowId } from './madeUpJbbArchiveProjects';
import type { MadeUpExport } from './madeUpJbbArchiveExport';

export const keptMoment = (day: string) => `${day}T10:00:00.0000000+00:00`;

const madeUpClaimLine = (id: string, more: Record<string, string>) => ({
	ClaimLineId: id,
	ValuationClaimId: 'mu-claim-1',
	ElementType: '0',
	SectionName: 'Made-up groundworks',
	LineType: '0',
	Quantity: '1.0000',
	Unit: 'item',
	CumulativeClaimed: '0.0000',
	PercentComplete: '0.0000',
	...more
});

const madeUpLineItem = (id: string, more: Record<string, string>) => ({
	ValuationLineItemId: id,
	ProjectId: alderRowId,
	ElementType: '0',
	SectionName: 'Made-up groundworks',
	LineType: '0',
	Quantity: '1.0000',
	Unit: 'item',
	...more
});

/** Two made-up claims on Alder Row, the first locked with its statement, the second still a draft. */
export const madeUpValuationClaimTables: MadeUpExport = {
	ValuationClaims: [
		{
			ValuationClaimId: 'mu-claim-1',
			ProjectId: alderRowId,
			ClaimNumber: '1',
			Name: 'Made-up November valuation',
			Status: '1',
			LockedAt: keptMoment('2026-11-05'),
			ContractSum: '250000.0000',
			NetVariations: '4000.0000',
			RevisedContractSum: '254000.0000',
			TotalWorksComplete: '17000.0000',
			RetentionPercent: '5.0000',
			RetentionHeld: '850.0000',
			CertifiedToDate: '16150.0000',
			PaymentDueExVat: '16150.0000'
		},
		{ ValuationClaimId: 'mu-claim-2', ProjectId: alderRowId, ClaimNumber: '2', Name: 'Made-up December valuation', Status: '0', LockedAt: '' }
	],
	ClaimLines: [
		madeUpClaimLine('mu-cl-1', { CostCode: 'GRD-EXC', Description: 'Made-up excavation', Rate: '12000.0000', LineAmount: '12000.0000', CumulativeClaimed: '9000.0000', PercentComplete: '75.0000', DisplayOrder: '1' }),
		madeUpClaimLine('mu-cl-2', { ElementType: '1', SectionName: 'Made-up allowances', Description: 'Made-up drainage allowance', Rate: '5000.0000', LineAmount: '5000.0000', CumulativeClaimed: '5000.0000', PercentComplete: '100.0000', LineType: '1', DisplayOrder: '2' }),
		madeUpClaimLine('mu-cl-3', { ElementType: '3', VariationRef: 'V7', VariationTitle: 'Made-up extra rooflight', Description: 'Made-up rooflight supply', Rate: '4000.0000', LineAmount: '4000.0000', CumulativeClaimed: '3000.0000', PercentComplete: '75.0000', DisplayOrder: '3' }),
		madeUpClaimLine('mu-cl-4', { ElementType: '3', VariationRef: 'V8', VariationTitle: 'Made-up porch', Description: 'Made-up porch canopy', Rate: '2500.0000', LineAmount: '2500.0000', LineType: '3', DisplayOrder: '4' })
	],
	ValuationLineItems: [
		madeUpLineItem('mu-li-1', { CostCode: 'GRD-EXC', Description: 'Made-up excavation', Rate: '12000.0000', LineAmount: '12000.0000', DisplayOrder: '1' }),
		madeUpLineItem('mu-li-2', { CostCode: 'GRD-FND', Description: 'Made-up foundations', Rate: '8000.0000', LineAmount: '8000.0000', DisplayOrder: '2' })
	]
};
