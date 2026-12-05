import type { SupabaseClient } from '@supabase/supabase-js';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { PipelineFirmLink } from '$lib/data/changes/officerChanges';

/** Which of the companies a person sits on are firms on the Pipeline, by name, each opening its own page. */
export async function pipelineFirmsAmong(supabase: SupabaseClient, companyNumbers: string[]): Promise<PipelineFirmLink[]> {
	if (companyNumbers.length === 0) return [];
	const { data, error } = await supabase.from('picked_prospects').select('company_number').in('company_number', companyNumbers);
	if (error) throw error;
	const pickedNumbers = (data ?? []).map((row) => row.company_number as string);
	const companies = await readRegisterCompaniesByNumber(supabase, pickedNumbers);
	return pickedNumbers
		.map((companyNumber) => ({ companyNumber, name: companies.get(companyNumber)?.name ?? companyNumber, href: `/clients/picked/${companyNumber}` }))
		.sort((first, second) => first.name.localeCompare(second.name));
}
