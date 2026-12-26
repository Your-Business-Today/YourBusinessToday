import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallerMessage } from '$lib/data/phoneLines/receptionist/callerMessage';
import { affiliatePersonWithClient } from '$lib/server/clients/affiliatePersonWithClient';
import { recordClientEvent } from '$lib/server/clients/recordClientEvent';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import { addPerson } from '$lib/server/people/addPerson';
import { isUniqueViolation } from '$lib/server/schema/uniqueViolation';

const phoneSource = 'phone_call';
const leadStage = 'lead';
const salesModule = 'sales';
const sameLeadMilliseconds = 7 * 24 * 60 * 60 * 1000;

async function findRecentLead(service: SupabaseClient, organisationId: string, callbackNumber: string): Promise<string | null> {
	if (callbackNumber === '') return null;
	const since = new Date(Date.now() - sameLeadMilliseconds).toISOString();
	const { data, error } = await service
		.from('clients')
		.select('id, client_contacts!inner(people!inner(phone))')
		.eq('kept_by_organisation_id', organisationId)
		.eq('lead_source', phoneSource)
		.gt('created_at', since)
		.eq('client_contacts.people.phone', callbackNumber)
		.limit(1)
		.maybeSingle();
	if (error) throw error;
	return data === null ? null : String(data.id);
}

function leadNameOf({ callerCompany, callerName, callbackNumber }: CallerMessage): string {
	const unnamed = callbackNumber === '' ? 'Caller who gave no name' : `Caller on ${callbackNumber}`;
	return [callerCompany, callerName, unnamed].find((name) => name !== '') ?? unnamed;
}

/** The lead takes the message's own id, so a message landed twice adds one. */
async function addLead(service: SupabaseClient, organisationId: string, message: CallerMessage): Promise<string> {
	const name = leadNameOf(message);
	const lead = { id: message.id, name, lifecycle_stage: leadStage, lead_source: phoneSource, kept_by_organisation_id: organisationId };
	const { error } = await service.from('clients').insert(lead);
	if (isUniqueViolation(error)) return message.id;
	if (error) throw error;
	const { callerName, callbackNumber: phone } = message;
	const { personId } = await addPerson(service, { name: callerName || name, email: '', phone, seniority: '', leadSource: phoneSource });
	await affiliatePersonWithClient(service, { personId, clientId: message.id, role: '', isPrimary: true });
	return message.id;
}

/**
 * Puts a caller who wants to buy on their company's own register, or finds them there when they rang in the last week.
 * Null when the company does not use Sales, so has no register anyone on it reads.
 */
export async function recordPhoneLead(service: SupabaseClient, organisationId: string, message: CallerMessage): Promise<string | null> {
	const switchedOn = await getSwitchedOnModules(service, organisationId);
	if (!switchedOn.includes(salesModule)) return null;
	const recentLeadId = await findRecentLead(service, organisationId, message.callbackNumber);
	const clientId = recentLeadId ?? (await addLead(service, organisationId, message));
	await recordClientEvent(service, clientId, 'enquiry_received', { message: message.message, source: phoneSource }, null);
	return clientId;
}
