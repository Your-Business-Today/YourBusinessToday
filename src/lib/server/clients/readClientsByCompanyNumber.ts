import type { SupabaseClient } from '@supabase/supabase-js';

/** A company on the clients register, found by its Companies House number. */
export type NumberedClient = { id: string; name: string };

/** The clients register's companies with the numbers given, each number to its company. */
export async function readClientsByCompanyNumber(supabase: SupabaseClient, companyNumbers: string[]): Promise<Map<string, NumberedClient>> {
	const { data, error } = await supabase.from('clients').select('id, name, company_number').in('company_number', companyNumbers);
	if (error) throw error;
	const clients = data.map((row) => [row.company_number as string, { id: row.id as string, name: row.name as string }] as const);
	return new Map(clients);
}
