import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { validatePutThroughPerson, type PutThroughGiven } from '$lib/data/phoneLines/putThroughRules';
import type { CallHours, PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { findOrganisationMember, getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { findPhoneLineByCode } from './calls/findPhoneLineByCode';

/** The account a person signs in with on the line's company: null when none is given, undefined when nobody there has it. */
async function findAccountOnCompany(supabase: SupabaseClient, line: PhoneLine, accountEmail: string | null): Promise<string | null | undefined> {
	if (accountEmail === null) return null;
	const members = await getMembersOfOrganisation(supabase, line.organisationId);
	return findOrganisationMember(members, accountEmail)?.id;
}

function hoursRow(hours: CallHours | null) {
	return { passed_on_from: hours?.from ?? null, passed_on_until: hours?.until ?? null, is_passed_on_every_day: hours?.isEveryDay ?? false };
}

async function writePutThrough(supabase: SupabaseClient, phoneLineId: string, person: PutThroughGiven, accountId: string | null): Promise<boolean> {
	const row = {
		phone_line_id: phoneLineId,
		name: person.name,
		number: person.number,
		when_to_use: person.whenToUse,
		is_rung_first: person.isRungFirst,
		account_id: accountId,
		...hoursRow(person.callHours)
	};
	if (person.putThroughId === null) {
		const { error } = await supabase.from('phone_line_put_throughs').upsert(row, { onConflict: 'phone_line_id,name' });
		if (error) throw error;
		return true;
	}
	const { data, error } = await supabase
		.from('phone_line_put_throughs')
		.update(row)
		.eq('id', person.putThroughId)
		.eq('phone_line_id', phoneLineId)
		.select('id');
	if (error) throw error;
	return (data ?? []).length > 0;
}

/** Adds someone to put callers through to on a line, or changes one already there; a sentence when it cannot. */
export async function savePutThroughPerson(
	supabase: SupabaseClient,
	given: Record<string, string>
): Promise<PutThroughGiven | string> {
	const person = validatePutThroughPerson(given);
	if (typeof person === 'string') return person;
	const line = await findPhoneLineByCode(supabase, person.lineCode);
	if (line === null) return phoneLineRefusals.lineNotHeld;
	const accountId = await findAccountOnCompany(supabase, line, person.accountEmail);
	if (accountId === undefined) return phoneLineRefusals.accountNotOnTheCompany;
	const isWritten = await writePutThrough(supabase, line.id, person, accountId);
	return isWritten ? person : phoneLineRefusals.putThroughNotKnown;
}
