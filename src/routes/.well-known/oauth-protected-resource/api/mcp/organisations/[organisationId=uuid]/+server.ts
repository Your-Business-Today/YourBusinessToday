import { json } from '@sveltejs/kit';
import { companyConnectorDoor } from '$lib/server/mcp/connectorDoors';
import { protectedResourceMetadata } from '$lib/server/oauth/oauthSettings';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, params }) => {
	const { resourcePath } = companyConnectorDoor(params.organisationId);
	return json(protectedResourceMetadata(url.origin, resourcePath));
};
