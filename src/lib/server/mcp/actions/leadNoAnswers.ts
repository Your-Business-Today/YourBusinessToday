import { validateRecordId } from '$lib/data/isUuid';
import { ukToday } from '$lib/data/ukClock';
import { leadRefusalFields } from '$lib/data/leadNo/leadNoRules';
import { describeCertificateSent, describeLeadNoStanding } from '$lib/data/leadNo/leadNoWords';
import { getClient } from '$lib/server/clients/getClient';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { deleteLeadData } from '$lib/server/leadNo/deleteLeadData';
import { listLeadsDueForDeletion } from '$lib/server/leadNo/listLeadsDueForDeletion';
import { readLeadNo, type LeadNoReading } from '$lib/server/leadNo/readLeadNo';
import { recordLeadRefusal } from '$lib/server/leadNo/recordLeadRefusal';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

function describeReading(reading: LeadNoReading): string {
	const heading = `${reading.clientName} (client ${reading.clientId}): ${describeLeadNoStanding(reading.standing)}`;
	if (reading.certificate === null) return heading;
	return `${heading}\n\nDrafted certificate:\n${reading.certificate}`;
}

export async function listDue(): Promise<string> {
	const due = await listLeadsDueForDeletion(supabaseServiceClient(), ukToday());
	if (due.length === 0) return 'No lead is due for deletion.';
	return due.map(describeReading).join('\n\n---\n\n');
}

export async function readOne(clientId: string): Promise<string> {
	const idRefusal = validateRecordId('clientId', clientId);
	if (idRefusal !== null) return idRefusal;
	const service = supabaseServiceClient();
	const lead = await getClient(service, clientId);
	if (lead === null) return `No company ${clientId} is on the register.`;
	return describeReading(await readLeadNo(service, lead, ukToday()));
}

export async function recordNo(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const clientId = readText(input, 'clientId');
	const idRefusal = validateRecordId('clientId', clientId);
	if (idRefusal !== null) return idRefusal;
	const refusal = { toldOn: readText(input, leadRefusalFields.toldOn), howTold: readText(input, leadRefusalFields.howTold) };
	const refused = await recordLeadRefusal(supabaseServiceClient(), { clientId, refusal, recordedBy: caller.accountId, today: ukToday() });
	if (refused !== null) return refused;
	return readOne(clientId);
}

export async function deleteData(caller: McpCaller, clientId: string): Promise<string> {
	const idRefusal = validateRecordId('clientId', clientId);
	if (idRefusal !== null) return idRefusal;
	const service = supabaseServiceClient();
	const lead = await getClient(service, clientId);
	if (lead === null) return `No company ${clientId} is on the register.`;
	const answer = await deleteLeadData(service, { lead, deletedBy: caller.accountId, today: ukToday() });
	if ('refusal' in answer) return answer.refusal;
	const { certificate, certificateSent } = answer.deletion;
	return `Deleted. ${describeCertificateSent(certificateSent)}\n\n${certificate}`;
}
