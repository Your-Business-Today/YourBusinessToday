import type { SupabaseClient } from '@supabase/supabase-js';
import { approachesPerDay } from '$lib/data/approaches/approachRules';
import { countSentSince, readBatchApproaches } from './approachWriter';
import { readApproachSending } from './approachSending';
import { readOpenBatch } from './approachBatchWriter';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { startOfUkDay } from '$lib/data/ukDayBounds';
import { ukClockAt } from '$lib/data/ukClock';
import type { ApproachBatch, ApproachSending, ProspectApproach } from '$lib/data/approaches/approach';

/** How approach sending stands: the open batch and its emails, today's sending against the cap, and the switch. */
export type ApproachesPage = {
	openBatch: ApproachBatch | null;
	approaches: ProspectApproach[];
	sentToday: number;
	perDay: number;
	sending: ApproachSending;
};

export async function loadApproachesPage(supabase: SupabaseClient): Promise<ApproachesPage> {
	const today = startOfUkDay(ukClockAt(new Date()).date);
	const [openBatch, sentToday, sending] = await Promise.all([readOpenBatch(supabase), countSentSince(supabase, today), readApproachSending(supabase)]);
	const approaches = openBatch === null ? [] : await namedApproaches(supabase, openBatch.id);
	return { openBatch, approaches, sentToday, perDay: approachesPerDay, sending };
}

/** The batch's emails with each firm's name from the register; one with no register entry shows its number. */
async function namedApproaches(supabase: SupabaseClient, batchId: string): Promise<ProspectApproach[]> {
	const approaches = await readBatchApproaches(supabase, batchId);
	const companies = await readRegisterCompaniesByNumber(supabase, approaches.map((approach) => approach.companyNumber));
	return approaches.map((approach) => ({ ...approach, firmName: companies.get(approach.companyNumber)?.name ?? approach.companyNumber }));
}
