import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { documentsPageAddress } from './documentHomes';
import { documentOwnerKinds, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import { readInputWaitingOn } from '$lib/server/projectDocuments/documentInputRequests';
import { reachableDocument } from './documentPeople';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { DocumentInputRequest } from '$lib/projectDocuments/documentInputRequest';
import type { McpCaller } from '../resolveMcpCaller';
import type { NamedOrganisation } from '$lib/data/organisationNames';

/** Input asked of the caller on one document they reach: whose document it is, and the line that says so. */
export type InputWaiting = { owner: DocumentOwner; ownerName: string; line: string };

const heading = '## Input asked of you on documents';
const someoneGone = 'Someone no longer here';

/** The input still asked of the caller on documents they reach, each with who asked, the question and how to answer it. */
export async function readInputWaiting(caller: McpCaller): Promise<InputWaiting[]> {
	const requests = await readInputWaitingOn(caller.supabase, caller.accountId);
	if (requests.length === 0) return [];
	const askers = await getAccountsById(caller.supabase, requests.map((request) => request.askedBy ?? request.askedOf));
	const waiting = await Promise.all(requests.map((request) => waitingOnDocument(caller, request, askers)));
	return waiting.filter((each): each is InputWaiting => each !== null);
}

export function describeInputWaiting(waiting: InputWaiting[]): string[] {
	if (waiting.length === 0) return [];
	return [heading, ...waiting.map((each) => each.line), ''];
}

/** The input asked on documents of the scope's projects, or of the organisation it is narrowed to. */
export function inputWaitingWithin(waiting: InputWaiting[], scope: CompanyScope): InputWaiting[] {
	const { organisation, projectIds } = scope;
	if (organisation === null) return waiting;
	return waiting.filter(({ owner }) => {
		if (owner.kind === documentOwnerKinds.organisation) return owner.id === organisation.id;
		return projectIds.includes(owner.id);
	});
}

/** The organisations whose own documents ask for input. */
export function organisationsAsking(waiting: InputWaiting[]): NamedOrganisation[] {
	const onOrganisations = waiting.filter(({ owner }) => owner.kind === documentOwnerKinds.organisation);
	return onOrganisations.map(({ owner, ownerName }) => ({ id: owner.id, name: ownerName }));
}

async function waitingOnDocument(caller: McpCaller, request: DocumentInputRequest, askers: { id: string; name: string }[]): Promise<InputWaiting | null> {
	const found = await reachableDocument(caller, request.documentId);
	if (found === null) return null;
	const askerName = askers.find((asker) => asker.id === request.askedBy)?.name ?? someoneGone;
	const { document, reached } = found;
	const place = `"${document.title}" on ${reached.name} (${documentsPageAddress(document.owner)})`;
	const line = `- ${askerName} asked on ${request.createdAt} for your input on ${place}: "${request.question}" — answer with answer_document_input, request id ${request.id}`;
	return { owner: document.owner, ownerName: reached.name, line };
}
