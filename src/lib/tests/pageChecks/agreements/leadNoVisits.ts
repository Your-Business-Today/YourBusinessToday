import { companyRow, madeUpClients, madeUpLeads } from '../madeUp/madeUpCompanies';
import { unquotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';
import type { AgreedVisit } from './pageAgreement';

const [alderAndFinch] = madeUpLeads;
const [elmRow] = madeUpClients;
const leadUnderElmRow: MadeUpRow = { ...companyRow(alderAndFinch), parent_client_id: elmRow.id };
const onlyTheSectionActs = 'The section states where the No stands; its form and its Delete are the only things to do.';

const leadAddress = `/leads/${unquotedCompanyId}`;
const sectionHeading = 'If they do not go ahead';
const certificateHeading = 'Certificate of deletion: Alder & Finch Joinery';

const toldUsNo: MadeUpRow = { client_id: unquotedCompanyId, told_on: '2026-11-01', how_told: 'Phoned Jeremy', recorded_by: null, recorded_at: '2026-11-01T10:00:00Z' };

const deletion: MadeUpRow = {
	id: '75757575-7575-4575-8575-000000000001',
	client_id: unquotedCompanyId,
	client_name: 'Alder & Finch Joinery',
	route: 'told_us_no',
	decided_on: '2026-11-01',
	delete_by: '2026-12-01',
	cleared: { brainPages: 12 },
	certificate: `${certificateHeading}\n\nAlder & Finch Joinery told us No on 1 Nov 2026.\n\nDeleted: 12 pages of its business brain.`,
	deleted_at: '2026-11-20T09:00:00Z',
	certificate_sent_to: 'owner@alderandfinch.example',
	certificate_sent_at: '2026-11-20T09:00:05Z'
};

const materialHeld = { brainPages: 12, workflowMaps: 2, preOnboardingAnswers: 1 };

function leadWith(tables: Record<string, MadeUpRow[]>): MadeUpData {
	const nothingYet = { clients: [leadUnderElmRow, companyRow(elmRow)], lead_refusals: [], lead_data_deletions: [], lead_first_terms_links: [], lead_quote_sendings: [] };
	return madeUpTogether(quotesKept(), { tables: { ...nothingYet, ...tables }, functions: { lead_material_counts: materialHeld } });
}

/** A lead's page as its No stands: still choosing, due for deletion with the certificate to read, and deleted. */
export const leadNoVisits: AgreedVisit[] = [
	{
		name: 'a lead still choosing, where staff can record a No it told us',
		address: leadAddress,
		isSignedIn: true,
		isEmpty: false,
		madeUp: () => leadWith({}),
		mustShow: [sectionHeading, 'The lead has not said No', 'How they told us'],
		mustOffer: ['Record their No'],
		rowsAreOnlyRead: onlyTheSectionActs
	},
	{
		name: 'a lead that told us No, with its deletion due and the certificate drafted',
		address: leadAddress,
		isSignedIn: true,
		isEmpty: false,
		madeUp: () => leadWith({ lead_refusals: [toldUsNo] }),
		mustShow: [sectionHeading, 'told us No on 1 Nov 2026', certificateHeading, 'Deleted: 12 pages of its business brain'],
		mustOffer: ['Delete'],
		rowsAreOnlyRead: onlyTheSectionActs
	},
	{
		name: 'a lead whose material was deleted, with its certificate on record',
		address: leadAddress,
		isSignedIn: true,
		isEmpty: false,
		madeUp: () => leadWith({ lead_data_deletions: [deletion] }),
		mustShow: [sectionHeading, 'was deleted on 20 Nov 2026', 'emailed to owner@alderandfinch.example', certificateHeading],
		mustOffer: [],
		rowsAreOnlyRead: 'Once deleted there is nothing left to do: the certificate is the record.'
	}
];
