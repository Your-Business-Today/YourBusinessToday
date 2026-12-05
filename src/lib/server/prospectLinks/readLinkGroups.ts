import type { SupabaseClient } from '@supabase/supabase-js';
import { firmsToCover, groupsOf, type LinkGroups } from '$lib/data/prospectLinks/linkGroups';
import { linkTables } from './linkRecord';
import { readEveryRow } from '$lib/server/pipeline/readEveryRow';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';

/** Every linked firm's group, read once for a whole list of firms. */
export async function readLinkGroups(supabase: SupabaseClient): Promise<LinkGroups> {
	const rows = await readEveryRow((first, last) => supabase.from(linkTables.groups).select('company_number, group_key').order('company_number').range(first, last));
	return groupsOf(rows.map((row) => ({ companyNumber: row.company_number as string, groupKey: row.group_key as string })));
}

/** The other firms one firm is linked with, following links through; none when it stands alone. */
export async function readLinkedNumbers(supabase: SupabaseClient, companyNumber: string): Promise<string[]> {
	const { data: own, error: ownError } = await supabase.from(linkTables.groups).select('group_key').eq('company_number', companyNumber).maybeSingle();
	if (ownError) throw ownError;
	if (own === null) return [];
	const members = supabase.from(linkTables.groups).select('company_number').eq('group_key', own.group_key as string);
	const { data, error } = await members.neq('company_number', companyNumber).order('company_number');
	if (error) throw error;
	return data.map((row) => row.company_number as string);
}

/** The linked firms an email to this firm must be regarding: every one still on the list. */
export async function readFirmsToCover(supabase: SupabaseClient, companyNumber: string): Promise<string[]> {
	const [linked, suppressed] = await Promise.all([readLinkedNumbers(supabase, companyNumber), readSuppressedCompanies(supabase)]);
	return firmsToCover(companyNumber, new Map([[companyNumber, linked]]), suppressed);
}
