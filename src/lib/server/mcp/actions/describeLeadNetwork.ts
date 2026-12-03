import { describeNetwork } from './describeNetwork';
import { readNetwork } from '$lib/server/network/readNetwork';
import type { McpCaller } from '../resolveMcpCaller';
import type { RegisterStanding } from '$lib/server/clients/area/areaPin';

const notALead = 'Network: not a lead yet, so nobody is connected to it on our register.';
const thisCompany = 'This company';

/** The network of a register company that is one of our leads or clients, as read_patch_company ends with it. */
export async function describeLeadNetwork(caller: McpCaller, standing: RegisterStanding | null): Promise<string> {
	if (standing === null) return notALead;
	const reading = await readNetwork(caller.supabase, { kind: 'lead', id: standing.clientId });
	return describeNetwork(thisCompany, standing.clientId, reading.connections, reading.route);
}
