import { describe, expect, it } from 'vitest';
import { archivedBidPackageOf } from './bidPackageRecords';
import { bidPackageDetailOf, summaryLinesOf } from './bidPackageDetail';
import { bidPackageListOf } from './bidPackageList';
import type { KeptBidPackages } from './keptBidPackages';

const roofing = 'mu-package-roof';
const guttering = 'mu-package-gutter';

function madeUpKept(): KeptBidPackages {
	return {
		packages: [
			archivedBidPackageOf({ BidPackageId: guttering, Number: '2', Title: 'Made-up guttering', Trade: 'Roofing', Status: '5', CreatedAt: '2026-10-09T08:00:00', ClosedAt: '2026-10-20T09:00:00' }),
			archivedBidPackageOf({ BidPackageId: roofing, Number: '1', Title: 'Made-up tiling', Trade: 'Roofing', Status: '1', CreatedAt: '2026-10-01T08:00:00', SpecificationSummary: '• Made-up tiles\n\n- Made-up battens' })
		],
		recipients: [
			{ RecipientId: 'mu-r2', BidPackageId: roofing, SubcontractorId: 'mu-co-2', Status: '0', InvitedAt: '2026-10-03T10:00:00' },
			{ RecipientId: 'mu-r1', BidPackageId: roofing, SubcontractorId: 'MU-CO-1', Status: '1', InvitedAt: '2026-10-02T10:00:00' }
		],
		lineItems: [
			{ LineItemId: 'mu-l2', BidPackageId: roofing, Description: 'Made-up battens', Trade: 'Roofing', SortOrder: '2', Coverage: '0' },
			{ LineItemId: 'mu-l3', BidPackageId: roofing, Description: 'Made-up rooflight', Trade: 'Roofing', SortOrder: '3', Coverage: '2', VariationOrderQuoteId: 'MU-V4' },
			{ LineItemId: 'mu-l1', BidPackageId: roofing, Description: 'Made-up tiles', Trade: 'Roofing', SortOrder: '1', Coverage: '1', CostCode: 'MU-ROOF' }
		],
		approaches: [{ BidPackageApproachId: 'mu-a1', BidPackageId: roofing, RecipientId: 'mu-r1', RecipientEmail: 'tiles@made-up.example', ApproachType: '3', Subject: 'Made-up invitation', SentAt: '2026-10-04T08:30:00' }],
		subcontractors: [
			{ SubcontractorId: 'mu-co-1', CompanyName: 'Made-up Tilers', ContactEmail: 'tiles@made-up.example' },
			{ SubcontractorId: 'mu-co-2', CompanyName: 'Made-up Roof Co', IsProspect: 'true' }
		],
		trades: [],
		companyTrades: [],
		costCentres: [{ Code: 'MU-ROOF', Name: 'Made-up roofing' }],
		boqLines: [],
		variations: [
			{ VariationOrderQuoteId: 'mu-v3', Number: '3', Title: 'Made-up wider door' },
			{ VariationOrderQuoteId: 'mu-v4', Number: '4', Title: 'Made-up rooflight' }
		]
	};
}

describe('the Bid Package Invites list', () => {
	it('lists open packages first, each with its firms in the order they were added', () => {
		const listed = bidPackageListOf(madeUpKept());
		expect(listed.map((each) => each.reference)).toEqual(['BPI-0001', 'BPI-0002']);
		expect(listed[0].firmsApproached).toBe('Made-up Tilers, Made-up Roof Co');
		expect(listed[1].status).toBe('Closed');
	});
});

describe('one bid package', () => {
	it('groups its lines by trade in the package order, naming the cost centre and what covers each', () => {
		const detail = bidPackageDetailOf(madeUpKept(), roofing.toUpperCase());
		const lines = detail?.lineGroups[0].lines ?? [];
		expect(lines.map((line) => line.lineItemId)).toEqual(['mu-l1', 'mu-l2', 'mu-l3']);
		expect(lines[0].costCodeTitle).toBe('MU-ROOF — Made-up roofing');
		expect(lines[0].coveredBy).toBe('CC · MU-ROOF');
		expect(lines[1].costCode).toBe('');
		expect(lines[1].coveredBy).toBe('Not linked');
		expect(lines[2].coveredBy).toBe('V4 · Made-up rooflight');
	});

	it('shows each firm on the tender list with its status and the latest approach sent to it', () => {
		const tender = bidPackageDetailOf(madeUpKept(), roofing)?.tender;
		const [tilers, roofCo] = tender?.invited ?? [];
		expect(tilers.status).toBe('Responded');
		expect(tilers.latestApproach).toEqual({ name: 'Full invitation to tender', isFullInvitation: true });
		expect(roofCo.latestApproach).toEqual({ name: 'Not recorded', isFullInvitation: false });
		expect(roofCo.isProspect).toBe(true);
		const [approach] = tender?.approaches ?? [];
		expect(approach.to).toBe('Made-up Tilers · tiles@made-up.example');
		expect(approach.sent).toBe('04 Oct 2026 08:30');
	});

	it('says when a closed package closed, and nothing for one still inviting', () => {
		expect(bidPackageDetailOf(madeUpKept(), guttering)?.closedNote).toMatch(/^Closed on .+ — the tender ended with no winner selected\.$/);
		expect(bidPackageDetailOf(madeUpKept(), roofing)?.closedNote).toBe('');
		expect(bidPackageDetailOf(madeUpKept(), 'mu-unknown')).toBeNull();
	});

	it('reads the summary as bullets with their own marks taken off', () => {
		expect(summaryLinesOf('• Made-up tiles\n\n- Made-up battens')).toEqual(['Made-up tiles', 'Made-up battens']);
	});
});
