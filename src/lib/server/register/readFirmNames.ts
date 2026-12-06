import type { SupabaseClient } from '@supabase/supabase-js';
import { readRegisterCompaniesByNumber } from './readRegisterCompaniesByNumber';
import { nameOnRegisterOr } from '$lib/data/register/nameOnRegister';

/** The register's name of each firm asked for, in the order asked; a firm the register has no name for keeps its number. */
export async function readFirmNames(supabase: SupabaseClient, companyNumbers: string[]): Promise<string[]> {
	const register = await readRegisterCompaniesByNumber(supabase, companyNumbers);
	return companyNumbers.map((companyNumber) => nameOnRegisterOr(register.get(companyNumber), companyNumber));
}
