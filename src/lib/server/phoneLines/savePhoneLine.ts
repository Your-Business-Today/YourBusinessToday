import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLineSetUp } from '$lib/data/phoneLines/phoneLine';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { validatePhoneLine } from '$lib/data/phoneLines/phoneLineRules';

async function isOrganisationHeld(supabase: SupabaseClient, organisationId: string): Promise<boolean> {
	const { data, error } = await supabase.from('organisations').select('id').eq('id', organisationId).maybeSingle();
	if (error) throw error;
	return data !== null;
}

async function isNumberOnAnotherLine(supabase: SupabaseClient, line: PhoneLineSetUp): Promise<boolean> {
	const { data, error } = await supabase.from('phone_lines').select('line_code').eq('number', line.number);
	if (error) throw error;
	return (data ?? []).some((held) => held.line_code !== line.lineCode);
}

/** Sets a line up, replacing what is held under its line code, or answers the sentence saying what does not fit. */
export async function savePhoneLine(
	supabase: SupabaseClient,
	given: Record<string, string>,
	setUpBy: string
): Promise<PhoneLineSetUp | string> {
	const line = validatePhoneLine(given);
	if (typeof line === 'string') return line;
	const isCompanyHeld = await isOrganisationHeld(supabase, line.organisationId);
	if (!isCompanyHeld) return phoneLineRefusals.companyNotKnown;
	const isNumberTaken = await isNumberOnAnotherLine(supabase, line);
	if (isNumberTaken) return phoneLineRefusals.numberOnAnotherLine;
	const row = {
		line_code: line.lineCode,
		number: line.number,
		name: line.name,
		organisation_id: line.organisationId,
		mailbox: line.mailbox,
		greeting: line.greeting,
		set_up_by: setUpBy,
		set_up_at: new Date().toISOString()
	};
	const { error } = await supabase.from('phone_lines').upsert(row, { onConflict: 'line_code' });
	if (error) throw error;
	return line;
}
