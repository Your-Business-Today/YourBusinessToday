import { json } from '@sveltejs/kit';
import { McpErrorCode, mcpFailure } from './mcpErrors';
import { answerMcpRequest } from './mcpMethods';
import { isNotification, readMcpRequest, type McpRequest } from './readMcpRequest';
import { protectedResourceMetadataAddress } from '$lib/server/oauth/oauthSettings';
import { refusalAtCompanyAddress } from './companyConnection';
import { resolveMcpCaller, type McpCaller } from './resolveMcpCaller';
import { refusalUntilTermsAccepted } from './termsGate';

/** A connector address: the path it is served at, and the caller it lets in, or null when it refuses them. */
export type ConnectorDoor = {
	resourcePath: string;
	admit: (caller: McpCaller) => Promise<McpCaller | null>;
};

type ConnectorCall = { request: Request; origin: string; payload: unknown; mcpRequest: McpRequest | null };

const acknowledged = 202;
const unauthorised = 401;
const methodNotAllowed = 405;

/** One JSON-RPC message posted to a connector address, answered as every connector address answers it. */
export async function answerConnectorPost(request: Request, url: URL, door: ConnectorDoor): Promise<Response> {
	const payload = await request.json().catch(() => undefined);
	const mcpRequest = payload === undefined ? null : readMcpRequest(payload);
	try {
		return await answer({ request, origin: url.origin, payload, mcpRequest }, door);
	} catch (failure) {
		console.error('MCP request failed', failure);
		return json(
			mcpFailure(mcpRequest?.id ?? null, McpErrorCode.InternalError, 'Something went wrong on our side. Try again shortly.')
		);
	}
}

export function answerConnectorGet(): Response {
	return new Response('This endpoint only answers JSON-RPC over POST.', { status: methodNotAllowed });
}

async function answer(call: ConnectorCall, door: ConnectorDoor): Promise<Response> {
	const { origin, payload, mcpRequest } = call;
	const caller = await resolveMcpCaller(call.request);
	if (caller === null) return askForAuthorisation(origin, door.resourcePath);
	if (payload === undefined) {
		return json(mcpFailure(null, McpErrorCode.ParseError, 'The body is not JSON'));
	}
	if (mcpRequest === null) {
		return json(mcpFailure(null, McpErrorCode.InvalidRequest, 'That is not a JSON-RPC request'));
	}
	if (isNotification(mcpRequest)) return new Response(null, { status: acknowledged });
	const termsRefusal = await refusalUntilTermsAccepted(caller, mcpRequest, origin);
	if (termsRefusal !== null) return json(termsRefusal);
	return json(await answerThroughDoor(caller, mcpRequest, door));
}

async function answerThroughDoor(caller: McpCaller, mcpRequest: McpRequest, door: ConnectorDoor): Promise<Record<string, unknown>> {
	const admittedCaller = await door.admit(caller);
	if (admittedCaller === null) return refusalAtCompanyAddress(mcpRequest) ?? answerMcpRequest(caller, mcpRequest);
	return answerMcpRequest(admittedCaller, mcpRequest);
}

function askForAuthorisation(origin: string, resourcePath: string): Response {
	const metadataAddress = protectedResourceMetadataAddress(origin, resourcePath);
	return new Response('Connect through OAuth, or send a client access token as a bearer token.', {
		status: unauthorised,
		headers: { 'WWW-Authenticate': `Bearer resource_metadata="${metadataAddress}"` }
	});
}
