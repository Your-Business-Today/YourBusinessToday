import type { SupabaseClient } from '@supabase/supabase-js';
import { accountsOutcomes, type AccountsReading } from '$lib/data/accountsReadingRules';
import { accountsReadingColumns, parseAccountsReading } from '$lib/server/register/accountsReadingRecord';
import { isActiveStatus, isLimitedCompanyNumber, prospectPicking } from '$lib/data/pickedProspects/pickedProspectRules';
import { isNonTradingCategory } from '$lib/data/registerRules';
import { isInATradeNotApproached } from '$lib/data/pickedProspects/tradesNotApproached';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

/** How many accounts readings one pass of the picker takes at a time. */
export const readingsPerPass = 500;

/** Where a picker that has never run starts: before any reading was kept. */
export const beforeAnyReading = '1970-01-01T00:00:00Z';

/** The readings kept after the marker whose cash and staff count put the company in the band, the oldest kept first. */
export async function readReadingsInTheBand(supabase: SupabaseClient, readAfter: string): Promise<AccountsReading[]> {
	const { data, error } = await supabase
		.from('company_accounts_readings')
		.select(accountsReadingColumns)
		.eq('outcome', accountsOutcomes.cashStated)
		.gte('cash', prospectPicking.leastCash)
		.gte('average_employees', prospectPicking.fewestEmployees)
		.lte('average_employees', prospectPicking.mostEmployees)
		.gt('read_at', readAfter)
		.order('read_at')
		.limit(readingsPerPass);
	if (error) throw error;
	return data.map(parseAccountsReading);
}

/** A register company YBT may approach: an active limited company that trades, not gone, not in a trade YBT leaves alone and not asked to be left alone. */
export function isPickable(company: RegisterCompany, suppressed: Set<string>): boolean {
	const isTrading = !isNonTradingCategory(company.accountCategory);
	const isStillThere = !company.isGone && isActiveStatus(company.companyStatus);
	const isLimited = isLimitedCompanyNumber(company.companyNumber);
	const isInAnApproachedTrade = !isInATradeNotApproached(company.sicCodes);
	return isTrading && isStillThere && isLimited && isInAnApproachedTrade && !suppressed.has(company.companyNumber);
}
