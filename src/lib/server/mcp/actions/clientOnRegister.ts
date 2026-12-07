import { getClient } from '$lib/server/clients/getClient';
import { noSuchClient } from './describeClient';
import { readText } from '../actionTypes';
import { validateRecordId } from '$lib/data/isUuid';
import type { Client } from '$lib/server/clients/clientRecord';
import type { McpCaller } from '../resolveMcpCaller';

/** The client the input names by its clientId, or why it cannot be read, naming the field. */
export async function clientOnRegister(caller: McpCaller, input: Record<string, unknown>): Promise<Client | string> {
	const clientId = readText(input, 'clientId');
	const idRefusal = validateRecordId('clientId', clientId);
	if (idRefusal !== null) return idRefusal;
	const client = await getClient(caller.supabase, clientId);
	return client ?? noSuchClient;
}
