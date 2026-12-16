import { companyDetails } from '$lib/data/companyDetails';
import { portalHosting, siteHosting } from '$lib/data/legal/hostingStatement';
import { themeCookieName } from '$lib/theme/themeChoice';
import { madeUpStaffMember } from '../madeUp/madeUpStaffMember';
import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const whereThingsRun = [siteHosting, portalHosting];

export const companyPageAgreement: PageAgreement = {
	route: '/company',
	agreed: 'Who Your Business Today is and what it does, public and with no sign-in, saying where its own site and the client portals run.',
	visits: [{ name: 'as anyone sees it', address: '/company', isSignedIn: false, isEmpty: false, madeUp: () => nothingMadeUp, mustShow: ['Company number', ...whereThingsRun], mustOffer: [] }]
};

export const privacyPageAgreement: PageAgreement = {
	route: '/privacy',
	agreed: 'The privacy statement, public and with no sign-in, naming every provider that processes data for us, Microsoft Azure among them, where the site and the portals run, and every cookie the site sets.',
	visits: [{ name: 'as anyone sees it', address: '/privacy', isSignedIn: false, isEmpty: false, madeUp: () => nothingMadeUp, mustShow: ['Who processes it for us', 'Microsoft Azure', ...whereThingsRun, 'Cookies', themeCookieName], mustOffer: [] }]
};

export const securityPageAgreement: PageAgreement = {
	route: '/security',
	agreed: 'The trust and security page for staff: where a client’s data lives, who can get in, AI, the providers we use and what happens if something goes wrong.',
	visits: [{ name: 'with no facts recorded yet', address: '/security', isSignedIn: true, isEmpty: false, madeUp: () => madeUpStaffMember, mustShow: ['Where your data lives', ...whereThingsRun], mustOffer: [] }]
};

export const complaintsPageAgreement: PageAgreement = {
	route: '/complaints',
	agreed:
		'The complaints procedure, public and with no sign-in: where to write, how quickly we acknowledge and answer, and who reviews it if the person is still unhappy.',
	visits: [
		{
			name: 'as anyone sees it',
			address: '/complaints',
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => nothingMadeUp,
			mustShow: ['How to complain', companyDetails.consultingEmail, 'If you are still unhappy'],
			mustOffer: []
		}
	]
};
