import { hashSecret } from '$lib/server/oauth/oauthTokens';
import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpProjectId } from './madeUpProject';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpDocumentId = '99999999-9999-4999-8999-999999999991';
export const madeUpSigningToken = 'made-up-signing-link-for-the-page-check';

const sentAt = '2026-12-10T09:00:00Z';
const terms = '# Terms of business\n\nWe will do the work described in the order, and you will pay within 30 days.';

/** Whose document it is: the made-up organisation, or the made-up project. */
export type MadeUpOwner = { project_id: string | null; organisation_id: string | null };

export const organisationOwned: MadeUpOwner = { project_id: null, organisation_id: madeUpOrganisationId };
export const projectOwned: MadeUpOwner = { project_id: madeUpProjectId, organisation_id: null };

function documentRow(owner: MadeUpOwner): MadeUpRow {
	return {
		id: madeUpDocumentId,
		...owner,
		title: 'Terms of business',
		summary: 'What we agree with every client',
		section: 'Contracts',
		position: 1,
		status: 'approved',
		flow: 'output',
		version_number: 1,
		filename: 'terms-of-business.md',
		mime_type: 'text/markdown',
		byte_count: terms.length,
		storage_path: null,
		added_by: madeUpViewer.id,
		recorded_at: sentAt,
		markdown: terms
	};
}

const versionRow = { id: '99999999-9999-4999-8999-999999999992', document_id: madeUpDocumentId, version_number: 1, filename: 'terms-of-business.md', mime_type: 'text/markdown', byte_count: terms.length, storage_path: null, added_by: madeUpViewer.id, recorded_at: sentAt, markdown: terms };

/** A signer row as the database answers it, open by default. */
export function signerRow(position: number, name: string, answered: MadeUpRow = {}): MadeUpRow {
	return {
		id: `99999999-9999-4999-8999-99999999990${position}`,
		request_id: '99999999-9999-4999-8999-999999999993',
		position,
		name,
		email: `${name.split(' ')[0].toLowerCase()}@example.test`,
		invited_at: sentAt,
		last_reminded_at: null,
		reminder_count: 0,
		opened_at: null,
		signed_at: null,
		declined_at: null,
		decline_reason: null,
		link_token_hash: position === 1 ? hashSecret(madeUpSigningToken) : null,
		...answered
	};
}

/** A request to sign the made-up document, with its signers inside it as the database embeds them. */
export function signingRequestRow(signers: MadeUpRow[], answered: MadeUpRow = {}): MadeUpRow {
	const request = { id: '99999999-9999-4999-8999-999999999993', document_id: madeUpDocumentId, version_number: 1, signing_order: 'in_order', message: 'Please sign by Friday.', expires_on: '2099-12-31', sent_by: madeUpViewer.id, sent_at: sentAt, withdrawn_at: null, completed_at: null, signed_version_number: null };
	return { ...request, ...answered, document_signers: signers };
}

/** What a document's page reads: the staff member's frame, the document, its one version and its signing requests. */
export function documentHolding(owner: MadeUpOwner, requests: MadeUpRow[]): MadeUpData {
	const signers = requests.flatMap((request) => request.document_signers as MadeUpRow[]);
	const tables = { project_documents: [documentRow(owner)], project_document_versions: [versionRow], document_signing_requests: requests, document_signers: signers, document_reviews: [], project_document_input_requests: [] };
	return madeUpTogether(madeUpStaffMember, { tables });
}
