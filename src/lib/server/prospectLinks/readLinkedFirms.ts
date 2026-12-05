import type { SupabaseClient } from '@supabase/supabase-js';
import { linkTables, parsePairRow } from './linkRecord';
import { readLinkedNumbers } from './readLinkGroups';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import type { LinkedFirm } from '$lib/data/prospectLinks/linkedFirm';
import type { LinkSignal } from '$lib/data/prospectLinks/linkReasons';

/** The firms a picked firm is linked with, each named by the register with why the two are taken to be one business. */
export async function readLinkedFirms(supabase: SupabaseClient, companyNumber: string): Promise<LinkedFirm[]> {
	const linked = await readLinkedNumbers(supabase, companyNumber);
	if (linked.length === 0) return [];
	const [signals, companies, suppressed] = await Promise.all([
		readSignals(supabase, companyNumber),
		readRegisterCompaniesByNumber(supabase, linked),
		readSuppressedCompanies(supabase)
	]);
	return linked.map((other) => ({
		companyNumber: other,
		name: companies.get(other)?.name ?? other,
		signals: signals.get(other) ?? [],
		isSkipped: suppressed.has(other)
	}));
}

async function readSignals(supabase: SupabaseClient, companyNumber: string): Promise<Map<string, LinkSignal[]>> {
	const query = supabase.from(linkTables.pairs).select('other_company_number, reason, detail').eq('company_number', companyNumber);
	const { data, error } = await query.order('reason');
	if (error) throw error;
	const signals = new Map<string, LinkSignal[]>();
	for (const { otherCompanyNumber, ...signal } of data.map(parsePairRow)) signals.set(otherCompanyNumber, [...(signals.get(otherCompanyNumber) ?? []), signal]);
	return signals;
}
