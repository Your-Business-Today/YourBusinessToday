import type { SupabaseClient } from '@supabase/supabase-js';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import type { BankRulesPanel } from '$lib/data/books/page/bankRuleRows';
import { describeBankRule } from '$lib/server/mcp/actions/describeBankRules';
import { findBankRules } from './bankRules';
import { findRuleTargetNames } from './bankRuleNames';
import { findChartOfAccounts } from './chartOfAccounts';
import { accountChoicesOf } from './organisationBilling/billingChoices';

const otherAccountTypes = [LedgerAccountTypes.asset, LedgerAccountTypes.liability, LedgerAccountTypes.equity];

/** The organisation's bank rules in the words the connector reads them back in, and the accounts a rule may move money with. */
export async function readBankRulesPanel(service: SupabaseClient, organisationId: string): Promise<BankRulesPanel> {
	const [rules, chart] = await Promise.all([findBankRules(service, organisationId), findChartOfAccounts(service, organisationId)]);
	const names = await findRuleTargetNames(service, organisationId, rules);
	const otherAccounts = otherAccountTypes.flatMap((accountType) => accountChoicesOf(chart, accountType));
	return { rules: rules.map((rule) => ({ id: rule.id, saysWhat: describeBankRule(rule, names) })), otherAccounts };
}
