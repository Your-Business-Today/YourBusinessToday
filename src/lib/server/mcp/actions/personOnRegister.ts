import { getPerson, type PersonInFull } from '$lib/server/people/getPerson';
import { noSuchPerson } from './describePerson';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpCaller } from '../resolveMcpCaller';

/** The person on the People register with that id, in full, or why they cannot be read, naming the field. */
export async function personOnRegister(caller: McpCaller, personId: string): Promise<PersonInFull | string> {
	const idRefusal = validateRecordId('personId', personId);
	if (idRefusal !== null) return idRefusal;
	const person = await getPerson(caller.supabase, personId);
	return person ?? noSuchPerson;
}
