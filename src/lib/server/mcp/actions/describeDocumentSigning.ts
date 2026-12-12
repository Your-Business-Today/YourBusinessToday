import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import { requestStandingOf, signerStandingOf } from '$lib/projectDocuments/signing/signingStanding';
import { signatureEvidenceWords, signedCopyWords } from '$lib/projectDocuments/signing/signatureEvidenceWords';
import { requestStandingWords, signerStandingWords } from '$lib/projectDocuments/signing/signingStandingWords';
import type { DocumentSigner, DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { LinkSending } from '$lib/server/documentSigning/signingCommands';

function whenOf(signer: DocumentSigner): string {
	const moment = signer.signedAt ?? signer.declinedAt ?? signer.openedAt ?? signer.invitedAt;
	if (moment === null) return '';
	return ` (${formatUkDateTime(moment)})`;
}

function describeSigner(request: DocumentSigningRequest, signer: DocumentSigner, ukToday: string): string {
	const standing = signerStandingWords[signerStandingOf(request, signer, ukToday)];
	const reason = signer.declineReason === null ? '' : ` — "${signer.declineReason}"`;
	const evidence = signatureEvidenceWords(signer);
	const evidenceLine = evidence === null ? '' : ` — ${evidence}`;
	return `  ${signer.position}. ${signer.name} <${signer.email}>: ${standing}${whenOf(signer)}${reason}${evidenceLine} (signer id: ${signer.id})`;
}

/** One request as the connector says it: where it stands, its version, order and last day, and every signer in turn. */
export function describeSigningRequest(request: DocumentSigningRequest, ukToday: string): string {
	const standing = requestStandingWords[requestStandingOf(request, ukToday)];
	const order = request.signingOrder.replaceAll('_', ' ');
	const heading = `- ${standing}: version ${request.versionNumber}, sent ${formatUkDateTime(request.sentAt)}, ${order}, links open until ${formatBritishDate(request.expiresOn)} (request id: ${request.id})`;
	const signers = request.signers.map((signer) => describeSigner(request, signer, ukToday));
	const copy = signedCopyWords(request);
	const copyLines = copy === null ? [] : [`  ${copy}.`];
	return [heading, ...signers, ...copyLines].join('\n');
}

/** What happened to each link a command tried to send. */
export function describeSendings(sendings: LinkSending[]): string {
	if (sendings.length === 0) return 'No link was due to go yet.';
	return sendings.map(({ signer, delivery }) => `${signer.name} <${signer.email}>: email ${delivery}`).join('\n');
}
