import { answerConnectorGet, answerConnectorPost } from '$lib/server/mcp/connectorDoor';
import { companyConnectorDoor } from '$lib/server/mcp/connectorDoors';
import type { RequestHandler } from './$types';

export const config = { maxDuration: 300 };

export const POST: RequestHandler = async ({ request, url, params }) =>
	answerConnectorPost(request, url, companyConnectorDoor(params.organisationId));

export const GET: RequestHandler = async () => answerConnectorGet();
