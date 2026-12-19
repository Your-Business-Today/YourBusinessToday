import { businessBrainHolding, madeUpBrainPageIds } from '../madeUp/madeUpBusinessBrain';
import { emailsTaggedTo } from '../madeUp/madeUpMailboxes';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpTogether } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const pageAddress = (pageId: string) => `/organisations/${madeUpOrganisationId}/business-brain/pages/${pageId}`;

export const businessBrainPageAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/business-brain/pages/[pageId=uuid]',
	agreed:
		'One page of Your Business Brain: its words, where it came from and the kind of place that is (public, told to us and not verified, or their own systems), its files, history and links, and how it is kept right: the role that owns it, the day it was last checked, a press to say it reads right today and a press to retire it, alone or folded into another page. A retired page says when it was retired and links to the page it was folded into. Under its words, the emails tagged to it from the mailboxes the organisation named, each with a press to take the tag off, and a way to tag another filed email here.',
	visits: [
		{
			name: 'a page in use with an owner',
			address: pageAddress(madeUpBrainPageIds.quoting),
			isSignedIn: true,
			isEmpty: false,
			madeUp: businessBrainHolding,
			mustShow: ['How a quote is written', 'Told to us, not verified', 'Keeping this page right', 'Owner role', 'Last checked', '1 Dec 2026', 'Retire this page'],
			mustOffer: ['It reads right today', 'Retire']
		},
		{
			name: 'a page with an email tagged to it',
			address: pageAddress(madeUpBrainPageIds.quoting),
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(businessBrainHolding(), { tables: emailsTaggedTo('brain_page_id', madeUpBrainPageIds.quoting, false) }),
			mustShow: ['How a quote is written', 'Emails', 'Brickwork valuation', 'Tagged here', 'Tag a filed email here'],
			mustOffer: ['Open in Gmail', 'Take off tag', 'Tag here']
		},
		{
			name: 'a page retired into another',
			address: pageAddress(madeUpBrainPageIds.oldQuoting),
			isSignedIn: true,
			isEmpty: false,
			madeUp: businessBrainHolding,
			mustShow: ['Quoting by spreadsheet', 'Retired on', '10 Dec 2026', 'It has left search, the index and the chatbots.'],
			mustOffer: ['Open the page it was folded into']
		}
	]
};
