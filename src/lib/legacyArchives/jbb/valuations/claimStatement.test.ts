import { describe, expect, it } from 'vitest';
import { archivedClaimOf } from './archivedClaim';
import { paddedVariationRefOf } from './statementLine';
import { statementLabelOf, statementLinesOf } from './claimStatement';
import { statementSectionsOf } from './statementSections';
import { depositBalanceOf, summaryRowsOf } from './valuationSummary';

const lockedClaim = archivedClaimOf({
	ValuationClaimId: 'claim-2',
	ProjectId: 'project-1',
	ClaimNumber: '2',
	Name: '',
	Status: '1',
	LockedAt: '2026-11-05T10:00:00.0000000+00:00',
	ContractSum: '100000.0000',
	DepositPercent: '10',
	DepositReleased: '500.0000',
	PaymentDueExVat: '4500.0000'
});
const draftClaim = archivedClaimOf({ ValuationClaimId: 'claim-3', ProjectId: 'project-1', ClaimNumber: '3', Name: 'December', Status: '0' });

const claimLine = (id: string, more: Record<string, string>) => ({
	ClaimLineId: id,
	ValuationClaimId: 'claim-2',
	ElementType: '0',
	SectionName: 'Groundworks',
	LineType: '0',
	Description: `Line ${id}`,
	LineAmount: '1000.0000',
	CumulativeClaimed: '500.0000',
	PercentComplete: '50',
	...more
});

const claimLines = [
	claimLine('a', { DisplayOrder: '2' }),
	claimLine('b', { DisplayOrder: '1', LineType: '3' }),
	claimLine('c', { ElementType: '3', VariationRef: '7', VariationTitle: 'Extra window', Description: '', CumulativeClaimed: '1000.0000' })
];
const lineItems: Record<string, string>[] = [
	{ ValuationLineItemId: 'item-1', ProjectId: 'project-1', ElementType: '0', SectionName: 'Roof', LineAmount: '2000.0000' },
	{ ValuationLineItemId: 'item-2', ProjectId: 'project-other', ElementType: '0', LineAmount: '9.0000' }
];

describe("a claim's statement", () => {
	it('reads a locked claim from its own rows, grouped by element, Declined lines never added in', () => {
		const sections = statementSectionsOf(statementLinesOf(lockedClaim, { claimLines, lineItems }));
		expect(sections.map((section) => [section.name, section.lineCount, section.total, section.claimed])).toEqual([
			['Contract Works', 2, 1000, 500],
			['Variations', 1, 1000, 1000]
		]);
		const [works, variations] = sections;
		expect(works.groups[0].lines.map((line) => line.key)).toEqual(['b', 'a']);
		expect(variations.groups[0].heading).toBe('V07 — Extra window');
		expect(variations.groups[0].lines[0].description).toBe('Extra window');
	});

	it("reads a draft as the project's bill with nothing claimed where no entry was made", () => {
		const lines = statementLinesOf(draftClaim, { claimLines, lineItems });
		expect(lines.map((line) => [line.key, line.amount, line.claimed])).toEqual([['item-1', 2000, 0]]);
		expect(statementLabelOf(draftClaim)).toBe('December — working copy');
		expect(statementLabelOf(lockedClaim)).toBe('Claim 2');
	});

	it('pads a variation reference to two places and keeps one with no number as written', () => {
		expect(['V2', '16', 'TBA'].map(paddedVariationRefOf)).toEqual(['V02', 'V16', 'TBA']);
	});

	it('adds the deposit lines to the summary only where the contract took a deposit', () => {
		const labels = summaryRowsOf(lockedClaim).map((row) => `${row.label} ${row.amount}`);
		expect(labels).toContain('Payment due before deposit (ex VAT) 5000');
		expect(labels).toContain('Less deposit released (10%) 500');
		expect(summaryRowsOf(draftClaim).map((row) => row.label)).not.toContain('Payment due before deposit (ex VAT)');
	});

	it('releases the deposit as the contract-side works are complete, never past what was invoiced', () => {
		const lines = statementLinesOf(lockedClaim, { claimLines, lineItems });
		expect(depositBalanceOf(lockedClaim, lines)).toEqual({ percent: 10, invoiced: 10000, releasedToDate: 50, stillToRelease: 9950 });
		expect(depositBalanceOf(draftClaim, [])).toBeNull();
	});
});
