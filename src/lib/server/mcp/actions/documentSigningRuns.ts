import { describeSendings, describeSigningRequest } from './describeDocumentSigning';
import { readSigningRequestsOn } from '$lib/server/documentSigning/readDocumentSigning';
import { readText } from '../actionTypes';
import { reachSigningRequest, signingContextFor } from './documentSigningReach';
import { remindSigner, sendDocumentForSigning, ukToday, withdrawSigningRequest } from '$lib/server/documentSigning/signingCommands';
import { requestStandingOf, requestStandings } from '$lib/projectDocuments/signing/signingStanding';
import { validateSigningAsked } from '$lib/projectDocuments/signing/validateSigningAsked';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

export async function sendForSigning(caller: McpCaller, input: Input): Promise<string> {
	const context = await signingContextFor(caller, readText(input, 'documentId'));
	if (typeof context === 'string') return context;
	const { document } = context;
	const asked = validateSigningAsked(input, document.id, ukToday());
	if (typeof asked === 'string') return `Not sent: ${asked}.`;
	const sent = await sendDocumentForSigning(context, asked);
	if ('refusal' in sent) return `Not sent: ${sent.refusal}`;
	const { request, sendings } = sent;
	const described = describeSigningRequest(request, ukToday());
	return `Sent "${document.title}" to be signed.\n${described}\n\nLinks:\n${describeSendings(sendings)}`;
}

export async function readSigning(caller: McpCaller, input: Input): Promise<string> {
	const context = await signingContextFor(caller, readText(input, 'documentId'));
	if (typeof context === 'string') return context;
	const { document } = context;
	const requests = await readSigningRequestsOn(caller.supabase, document.id);
	if (requests.length === 0) return `"${document.title}" has never been sent to be signed.`;
	const today = ukToday();
	const described = requests.map((request) => describeSigningRequest(request, today));
	return [`"${document.title}", sent to be signed:`, ...described].join('\n');
}

export async function remind(caller: McpCaller, input: Input): Promise<string> {
	const reached = await reachSigningRequest(caller, readText(input, 'requestId'));
	if (typeof reached === 'string') return reached;
	const { context, request } = reached;
	const signer = request.signers.find(({ id }) => id === readText(input, 'signerId'));
	if (signer === undefined) return 'Nobody asked to sign on that request has that signer id. Call read_document_signing for them.';
	const delivery = await remindSigner(context, request, signer);
	if (delivery === null) return `Not sent: it is not ${signer.name}'s turn to sign, or the request is no longer open.`;
	if (typeof delivery === 'object') return `Not sent: ${delivery.refusal}`;
	return `A fresh link to ${signer.name} <${signer.email}>: email ${delivery}. Their earlier link no longer works.`;
}

export async function withdraw(caller: McpCaller, input: Input): Promise<string> {
	const reached = await reachSigningRequest(caller, readText(input, 'requestId'));
	if (typeof reached === 'string') return reached;
	const { context, request } = reached;
	const isOpen = requestStandingOf(request, ukToday()) === requestStandings.open;
	if (!isOpen) return 'Not withdrawn: that request is no longer open.';
	await withdrawSigningRequest(context, request);
	const { document } = context;
	return `Withdrawn. Every link to "${document.title}" on that request now says so, and none can be signed.`;
}
