import { answerConnectorGet, answerConnectorPost } from '$lib/server/mcp/connectorDoor';
import { plainConnectorDoor } from '$lib/server/mcp/connectorDoors';
import type { RequestHandler } from './$types';

export const config = { maxDuration: 300 };

export const POST: RequestHandler = async ({ request, url }) => answerConnectorPost(request, url, plainConnectorDoor);

export const GET: RequestHandler = async () => answerConnectorGet();
