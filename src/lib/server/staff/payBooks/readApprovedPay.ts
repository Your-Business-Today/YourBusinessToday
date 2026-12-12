import type { SupabaseClient } from '@supabase/supabase-js';
import { readPayPeriods } from '../pay/readPayPeriods';
import { readPayFilings, readPayLines } from '../pay/readPayVersions';
import { approvedFilingsByPeriod } from '$lib/data/staff/payslips/payslip';
import { payPostingAmountsOf } from '$lib/data/staff/payBooks/payPostingAmounts';
import type { ApprovedPay } from '$lib/data/staff/payBooks/approvedPay';

/** Each pay period's newest approved filing, latest period first, with what it comes to account by account. */
export async function readApprovedPay(supabase: SupabaseClient, organisationId: string): Promise<ApprovedPay[]> {
	const listed = await readPayPeriods(supabase, organisationId);
	const filings = await readPayFilings(
		supabase,
		listed.map((period) => period.id)
	);
	const approved = approvedFilingsByPeriod(filings);
	const versionNumbers = new Map(filings.map((filing) => [filing.id, filing.versionNumber]));
	const lines = await readPayLines(
		supabase,
		[...approved.values()].map((filing) => filing.id)
	);
	return listed.flatMap(({ id, firstDay, lastDay, payDay }) => {
		const filing = approved.get(id);
		if (filing === undefined) return [];
		const period = { id, firstDay, lastDay, payDay };
		const amounts = payPostingAmountsOf(lines.get(filing.id) ?? []);
		return [{ period, payPeriodId: id, payDay, versionId: filing.id, versionNumber: versionNumbers.get(filing.id) ?? 0, amounts }];
	});
}
