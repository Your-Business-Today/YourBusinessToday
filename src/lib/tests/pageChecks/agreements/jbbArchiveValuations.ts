import { jbbArchiveValuationsHolding } from '../madeUp/madeUpJbbArchiveValuations';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The valuations, invoices and certificates are as the portal kept them; nothing is raised, approved or sent from here.';

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveValuationAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/valuation',
	agreed:
		"A project's valuations as the portal showed them: each claim's statement, line by line under its sections, " +
		'with its summary figures, and the valuation invoices raised against them with where each had got to.',
	visits: [
		{
			name: "a project's valuations and invoices",
			address: '/archive/jbb/projects/mu-project-alder/valuation',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveValuationsHolding,
			mustShow: ['Made-up November valuation', 'Contract Works', 'Made-up excavation', 'Variations', 'VI-0001', 'Paid', 'Made-up wrong period'],
			mustOffer: ['Made-up December valuation'],
			rowsAreOnlyRead: recordsAreOnlyRead
		},
		awaitingVisit('/archive/jbb/projects/mu-project-alder/valuation')
	]
};

export const jbbArchivePaymentCertificatesAgreement: PageAgreement = {
	route: '/archive/jbb/finance/payment-certificates',
	agreed:
		"The payment certificates register as the portal showed it: every certificate filed, by project, with its amount, " +
		'the valuation claim it answers, an overpayment recovered marked as such, and its file to open.',
	visits: [
		{
			name: 'the certificates by project',
			address: '/archive/jbb/finance/payment-certificates',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveValuationsHolding,
			mustShow: ['Made-up Interim Certificate 1', 'Overpayment recovered', 'MUB-2026-001 — Alder Row'],
			mustOffer: ['Open', 'All projects'],
			rowsAreOnlyRead: recordsAreOnlyRead
		},
		awaitingVisit('/archive/jbb/finance/payment-certificates')
	]
};
