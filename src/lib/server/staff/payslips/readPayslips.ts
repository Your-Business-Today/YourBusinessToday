import type { SupabaseClient } from '@supabase/supabase-js';
import { readPayPeriods } from '../pay/readPayPeriods';
import { readPayFilings, readPayLines } from '../pay/readPayVersions';
import { newestFilesByPeriod, noticesByFiling } from './payslipFileRecords';
import { approvedFilingsByPeriod, type Payslip, type PayslipFile, type PayslipFiling } from '$lib/data/staff/payslips/payslip';
import type { PayPeriod } from '$lib/data/staff/pay/payPeriod';
import type { PayLine } from '$lib/data/staff/pay/payFigures';

/** Everything a person's payslips are made from, read once for every period. */
type PayslipSources = {
	staffMemberId: string;
	approved: Map<string, PayslipFiling & { approvedAt: string }>;
	lines: Map<string, PayLine[]>;
	files: Map<string, PayslipFile>;
	notices: Map<string, string>;
};

function payslipOf(period: PayPeriod, sources: PayslipSources): Payslip[] {
	const filing = sources.approved.get(period.id);
	if (filing === undefined) return [];
	const versionLines = sources.lines.get(filing.id) ?? [];
	const line = versionLines.find((candidate) => candidate.staffMemberId === sources.staffMemberId);
	if (line === undefined) return [];
	const file = sources.files.get(period.id) ?? null;
	const toldAt = sources.notices.get(filing.id) ?? null;
	const { approvedAt } = filing;
	return [{ period, payPeriodId: period.id, net: line.net, versionId: filing.id, approvedAt, line, file, toldAt }];
}

/** Every payslip of one person on the organisation, latest period first: their line of each period's approved filing. */
export async function readPayslipsOf(supabase: SupabaseClient, organisationId: string, staffMemberId: string): Promise<Payslip[]> {
	const listed = await readPayPeriods(supabase, organisationId);
	const periods: PayPeriod[] = listed.map(({ id, firstDay, lastDay, payDay }) => ({ id, firstDay, lastDay, payDay }));
	const periodIds = periods.map((period) => period.id);
	const approved = approvedFilingsByPeriod(await readPayFilings(supabase, periodIds));
	const versionIds = [...approved.values()].map((filing) => filing.id);
	const [lines, files, notices] = await Promise.all([
		readPayLines(supabase, versionIds),
		newestFilesByPeriod(supabase, staffMemberId),
		noticesByFiling(supabase, staffMemberId)
	]);
	const sources = { staffMemberId, approved, lines, files, notices };
	return periods.flatMap((period) => payslipOf(period, sources));
}
