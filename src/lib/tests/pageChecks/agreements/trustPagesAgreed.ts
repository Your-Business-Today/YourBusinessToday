import { portalHosting, siteHosting } from '$lib/data/legal/hostingStatement';
import { madeUpStaffMember } from '../madeUp/madeUpStaffMember';
import { trustFactsHolding } from '../madeUp/madeUpTrustFacts';
import { adminTrustFactsAgreement } from './adminTrustFacts';
import type { PageAgreement } from './pageAgreement';

const whereThingsRun = [siteHosting, portalHosting];
const pdfDownload = 'Download the one-page PDF';

export const securityPageAgreement: PageAgreement = {
	route: '/security',
	agreed: 'The trust and security page for staff: where a client’s data lives, who can get in, AI, the providers we use with each running portal’s own, what happens if something goes wrong, and the one-page PDF to download for questionnaires.',
	visits: [
		{ name: 'with no facts recorded yet', address: '/security', isSignedIn: true, isEmpty: false, madeUp: () => madeUpStaffMember, mustShow: ['Where your data lives', ...whereThingsRun], mustOffer: [pdfDownload] },
		{ name: 'with a portal’s providers recorded', address: '/security', isSignedIn: true, isEmpty: false, madeUp: () => trustFactsHolding(true), mustShow: ['Made Up Fire Portal: Xero: invoices and contacts', 'Made Up Property Portal: [To confirm:'], mustOffer: [pdfDownload] }
	]
};

/** The trust and security page and the administrator's page that keeps the facts it reads. */
export const trustPageAgreements: PageAgreement[] = [securityPageAgreement, adminTrustFactsAgreement];
