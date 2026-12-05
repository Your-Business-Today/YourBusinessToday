import type { SupabaseClient } from '@supabase/supabase-js';
import { getAccountsReading } from '$lib/server/register/accountsReadingWriter';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { AccountsReading } from '$lib/data/accountsReadingRules';
import type { KeyFinancials } from '$lib/data/prospectSummary/keyFinancials';
import type { PickedFigures } from '$lib/data/pickedProspects/pickedProspect';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

/** A picked firm by number with the figures it was picked on, which stand in where no reading of its accounts is kept. */
export type PickedFirmFigures = PickedFigures & { companyNumber: string };

/** One firm's key financials, from the latest reading of its accounts and the register. */
export async function readKeyFinancials(supabase: SupabaseClient, firm: PickedFirmFigures): Promise<KeyFinancials> {
	const { companyNumber } = firm;
	const [reading, companies] = await Promise.all([getAccountsReading(supabase, companyNumber), readRegisterCompaniesByNumber(supabase, [companyNumber])]);
	return keyFinancialsOf(firm, reading, companies.get(companyNumber));
}

/** One firm's figures: its accounts as last read, else the figures it was picked on, with its age and SIC codes from the register. */
export function keyFinancialsOf(picked: PickedFigures, reading: AccountsReading | null, company: RegisterCompany | undefined): KeyFinancials {
	const registered = { incorporatedOn: company?.incorporatedOn ?? '', sicCodes: company?.sicCodes ?? [] };
	if (reading === null) return { ...pickedFiguresAlone(picked), ...registered };
	return {
		cash: reading.cash ?? picked.cash,
		netAssets: reading.netAssets,
		currentAssets: reading.currentAssets,
		creditors: reading.creditors,
		averageEmployees: reading.averageEmployees ?? picked.averageEmployees,
		accountsMadeUpTo: reading.madeUpTo ?? picked.accountsMadeUpTo,
		...registered
	};
}

function pickedFiguresAlone(picked: PickedFigures) {
	const { cash, averageEmployees, accountsMadeUpTo } = picked;
	return { cash, netAssets: null, currentAssets: null, creditors: null, averageEmployees, accountsMadeUpTo };
}
