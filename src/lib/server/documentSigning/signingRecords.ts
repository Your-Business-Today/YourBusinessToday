import type { DocumentSigner, DocumentSigningRequest, SignatureEvidence } from '$lib/projectDocuments/signing/documentSigning';
import type { SigningOrder } from '$lib/data/documentSigningRules';

export const signingRequestTable = 'document_signing_requests';
export const signerTable = 'document_signers';

export const signerColumns =
	'id, request_id, position, name, email, invited_at, last_reminded_at, reminder_count, opened_at, signed_at, declined_at, decline_reason, signed_name, signed_position, signing_for, agreed_to_sign_electronically_at, answered_from_address, answered_in_browser, signed_fingerprint';

export const signingRequestColumns = `id, document_id, version_number, signing_order, message, expires_on, sent_by, sent_at, withdrawn_at, completed_at, signed_version_number, document_signers (${signerColumns})`;

const textOrNull = (value: unknown) => (value as string | null) ?? null;

function evidenceOf(row: Record<string, unknown>): SignatureEvidence | null {
	if (row.signed_fingerprint === null || row.signed_fingerprint === undefined) return null;
	return {
		signedName: row.signed_name as string,
		signedPosition: row.signed_position as string,
		signingFor: row.signing_for as string,
		agreedToSignElectronicallyAt: row.agreed_to_sign_electronically_at as string,
		answeredFromAddress: row.answered_from_address as string,
		answeredInBrowser: row.answered_in_browser as string,
		signedFingerprint: row.signed_fingerprint as string
	};
}

export function parseSigner(row: Record<string, unknown>): DocumentSigner {
	return {
		id: row.id as string,
		requestId: row.request_id as string,
		position: row.position as number,
		name: row.name as string,
		email: row.email as string,
		invitedAt: textOrNull(row.invited_at),
		lastRemindedAt: textOrNull(row.last_reminded_at),
		reminderCount: row.reminder_count as number,
		openedAt: textOrNull(row.opened_at),
		signedAt: textOrNull(row.signed_at),
		declinedAt: textOrNull(row.declined_at),
		declineReason: textOrNull(row.decline_reason),
		evidence: evidenceOf(row)
	};
}

function signersInOrder(rows: unknown): DocumentSigner[] {
	const signers = ((rows as Record<string, unknown>[] | null) ?? []).map(parseSigner);
	return signers.sort((first, second) => first.position - second.position);
}

export function parseSigningRequest(row: Record<string, unknown>): DocumentSigningRequest {
	return {
		id: row.id as string,
		documentId: row.document_id as string,
		versionNumber: row.version_number as number,
		signingOrder: row.signing_order as SigningOrder,
		message: textOrNull(row.message),
		expiresOn: row.expires_on as string,
		sentBy: textOrNull(row.sent_by),
		sentAt: row.sent_at as string,
		withdrawnAt: textOrNull(row.withdrawn_at),
		completedAt: textOrNull(row.completed_at),
		signedVersionNumber: (row.signed_version_number as number | null) ?? null,
		signers: signersInOrder(row.document_signers)
	};
}
