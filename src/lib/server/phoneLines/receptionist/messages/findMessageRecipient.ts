import type { SupabaseClient } from '@supabase/supabase-js';
import type { HeldReceptionist } from '../receptionistRecord';

type Row = Record<string, unknown>;

async function readAccountAskedFor(service: SupabaseClient, lineId: string, askedFor: string): Promise<string | null> {
	const { data, error } = await service.from('phone_line_put_throughs').select('name, account_id').eq('phone_line_id', lineId);
	if (error) throw error;
	const wanted = askedFor.toLowerCase();
	const people: Row[] = data ?? [];
	const person = people.find(({ name }) => String(name).toLowerCase() === wanted);
	return typeof person?.account_id === 'string' ? person.account_id : null;
}

async function readPeopleOnCompany(service: SupabaseClient, organisationId: string): Promise<Row[]> {
	const { data, error } = await service
		.from('organisation_members')
		.select('account_id, is_manager')
		.eq('organisation_id', organisationId)
		.order('created_at');
	if (error) throw error;
	return data ?? [];
}

/**
 * Whose message it is: the person asked for, while the line holds their account and they are still on its company, else
 * the company's longest-standing manager; null when the company has no manager to give it to.
 */
export async function findMessageRecipient(service: SupabaseClient, { lineId, organisationId }: HeldReceptionist, askedFor: string): Promise<string | null> {
	const [accountAskedFor, people] = await Promise.all([readAccountAskedFor(service, lineId, askedFor), readPeopleOnCompany(service, organisationId)]);
	const personAskedFor = people.find((person) => person.account_id === accountAskedFor);
	const recipient = personAskedFor ?? people.find((person) => person.is_manager === true);
	return recipient === undefined ? null : String(recipient.account_id);
}
