import { exportSentTables } from '../madeUp/madeUpLeadView';
import { madeUpClientId } from '../madeUp/madeUpPortalBilling';
import { madeUpTogether } from '../standIn/madeUpData';
import { leadViewHolding } from './leadViewHolding';
import { clientOrganisationId } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

const elmRow = { id: madeUpClientId, name: 'Elm Row Property Care' };
const signedClient = { ...elmRow, lifecycle_stage: 'client' };
const leadNotYetAccepted = { ...elmRow, lifecycle_stage: 'lead' };

const portalExportAgreement: PageAgreement = {
	route: '/portal/export',
	agreed:
		'Where a business that cannot connect sends its own write-up: the prompt to run in its own Claude, the file to send, and what it has sent. A lead sends nothing until the first terms are accepted, and the page says so.',
	visits: [
		{
			name: 'a business that has sent one write-up',
			address: '/portal/export',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(leadViewHolding(), { tables: { clients: [signedClient], ...exportSentTables(clientOrganisationId) } }),
			mustShow: ['Send an export', 'Write up how my business works, for Your Business Today.', 'how-we-work.docx', '2 Dec 2026'],
			mustOffer: ['Copy', 'Send the file', 'Connect your Claude instead'],
			rowsAreOnlyRead: 'A file sent is kept as it arrived; the business reads the list and sends another to add to it.'
		},
		{
			name: 'a lead before the first terms are accepted',
			address: '/portal/export',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(leadViewHolding(), { tables: { clients: [leadNotYetAccepted], lead_first_terms_links: [] } }),
			mustShow: ['Your export can be sent once your business has accepted', 'Nothing has been sent yet.'],
			mustOffer: ['Copy', 'Connect your Claude instead']
		}
	]
};

const portalConnectAgreement: PageAgreement = {
	route: '/portal/connect',
	agreed: 'How a client connects their Claude: the address, the steps for each plan, the one prompt, what to do with no Claude yet, and the way to send an export instead.',
	visits: [
		{
			name: 'a contact reading how to connect',
			address: '/portal/connect',
			isSignedIn: true,
			isEmpty: false,
			madeUp: leadViewHolding,
			mustShow: ['Connect your Claude', 'Your one prompt', 'No Claude yet?', 'Open claude.ai in your browser'],
			mustOffer: ['Copy', 'Send an export instead'],
			rowsAreOnlyRead: 'The steps for each plan are read and followed in Claude; nothing on them is changed here.'
		}
	]
};

/** The pages a business that cannot connect is sent to: the export it sends, and how to connect after all. */
export const leadExportAgreements: PageAgreement[] = [portalExportAgreement, portalConnectAgreement];
