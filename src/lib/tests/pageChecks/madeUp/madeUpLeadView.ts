import { businessBrainTablesOf } from './madeUpBusinessBrain';
import { madeUpViewer } from '../standIn/madeUpViewer';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const quoteId = '79797979-7979-4979-8979-000000000001';
const requestId = '79797979-7979-4979-8979-000000000002';
const documentId = '79797979-7979-4979-8979-000000000003';
const sentAt = '2026-12-02T09:00:00Z';

const quoteLine: MadeUpRow = {
	position: 1, name: 'Set-up', delivers: 'The portal, with your records moved in', timing: 'Two weeks', fee_basis: 'fixed', fee_note: '',
	quantity: 1, unit_price: 2500, fee_amount: 2500, discount_percent: 0, income_account_id: null, cost_centre_id: null, vat_rate: 'standard', vat_percent: 20
};

const signerAwaited: MadeUpRow = {
	id: '79797979-7979-4979-8979-000000000004', request_id: requestId, position: 1, name: 'Hannah Whitlock', email: madeUpViewer.email,
	invited_at: sentAt, last_reminded_at: null, reminder_count: 0, opened_at: null, signed_at: null, declined_at: null, decline_reason: null
};

const signingRequest: MadeUpRow = {
	id: requestId, document_id: documentId, version_number: 1, signing_order: 'all_at_once', message: null, expires_on: '2099-12-31',
	sent_by: null, sent_at: sentAt, withdrawn_at: null, completed_at: null, signed_version_number: null, document_signers: [signerAwaited]
};

/**
 * What a lead's own login reads beside its maps: the brain of its organisation, a quote sent to the signed-in contact and
 * still waiting on them, and the day its people first opened the AI-first map.
 */
export function leadViewTables(clientId: string, organisationId: string): MadeUpData['tables'] {
	const quote = {
		id: quoteId, client_id: clientId, version: 1, title: 'Portal set-up and support', introduction: '', terms: '', prepared_on: '2026-12-01',
		valid_until: '2026-12-31', filed_at: '2026-12-01T10:00:00Z', lead_quote_lines: [quoteLine]
	};
	return {
		...businessBrainTablesOf(organisationId),
		lead_quotes: [quote],
		lead_quote_sendings: [{ lead_quote_id: quoteId, document_id: documentId, document_signing_requests: signingRequest }],
		ai_first_map_first_views: [{ organisation_id: organisationId, first_seen_at: '2026-12-03T09:30:00Z', seen_by: madeUpViewer.id }]
	};
}

/** One write-up the business sent from its own login, kept with its organisation's brain. */
export function exportSentTables(organisationId: string): MadeUpData['tables'] {
	const sentFile = {
		id: '79797979-7979-4979-8979-000000000005', organisation_id: organisationId, filename: 'how-we-work.docx', mime_type: 'application/msword',
		byte_count: 48000, storage_path: `${organisationId}/how-we-work.docx`, sent_by: madeUpViewer.id, expires_at: '2026-12-02T12:00:00Z',
		recorded_at: '2026-12-02T10:05:00Z'
	};
	return { business_brain_files: [sentFile] };
}
