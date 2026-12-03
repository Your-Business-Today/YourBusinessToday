import type { SupabaseClient } from '@supabase/supabase-js';
import { approachEmailOf } from './approachEmail';
import { approachesPerDay, approachStates } from '$lib/data/approaches/approachRules';
import { countSentSince, markApproach, readBatchApproaches } from './approachWriter';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import { recordApproachOnLead } from './recordApproachOnLead';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { startOfUkDay } from '$lib/data/ukDayBounds';
import { ukClockAt } from '$lib/data/ukClock';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { BatchSending } from '$lib/data/approaches/describeBatchSending';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

type Sending = { supabase: SupabaseClient; actorId: string; suppressed: Set<string>; companies: Map<string, RegisterCompany>; room: number; tally: BatchSending };

/**
 * Sends the batch's drafts, as many as today's cap still allows, from YBT's own address; a firm that asked to be left
 * alone is withheld. Each email that goes is logged on its lead in the name of whoever drafted it, or of the approver when
 * nobody is recorded as its drafter. Drafts the cap held back stay drafts for the next day.
 */
export async function sendApproachBatch(supabase: SupabaseClient, batchId: string, actorId: string): Promise<BatchSending> {
	const drafts = (await readBatchApproaches(supabase, batchId)).filter((approach) => approach.state === approachStates.drafted);
	const [sentToday, suppressed, companies] = await Promise.all([
		countSentSince(supabase, startOfUkDay(ukClockAt(new Date()).date)),
		readSuppressedCompanies(supabase),
		readRegisterCompaniesByNumber(supabase, drafts.map((draft) => draft.companyNumber))
	]);
	const tally = { sent: 0, withheld: 0, failed: 0, leftForLater: 0, isEmailUnconfigured: false };
	const sending = { supabase, actorId, suppressed, companies, room: approachesPerDay - sentToday, tally };
	for (const draft of drafts) await sendOne(sending, draft);
	return tally;
}

async function sendOne(sending: Sending, draft: ProspectApproach): Promise<void> {
	const { supabase, tally, suppressed, companies } = sending;
	if (suppressed.has(draft.companyNumber)) return withhold(supabase, draft, tally);
	const isOverCap = tally.sent >= sending.room;
	if (isOverCap || tally.isEmailUnconfigured) return holdForLater(tally);
	const delivery = await sendTransactionalEmail(approachEmailOf(draft));
	if (delivery === emailDeliveries.skipped) return markUnconfigured(tally);
	if (delivery === emailDeliveries.failed) return failed(supabase, draft, tally);
	await markApproach(supabase, draft.id, approachStates.sent);
	tally.sent++;
	const company = companies.get(draft.companyNumber);
	if (company === undefined) return;
	const creditedTo = draft.draftedBy ?? sending.actorId;
	await recordApproachOnLead(supabase, draft, company, creditedTo);
}

async function withhold(supabase: SupabaseClient, draft: ProspectApproach, tally: BatchSending): Promise<void> {
	await markApproach(supabase, draft.id, approachStates.withheld);
	tally.withheld++;
}

async function failed(supabase: SupabaseClient, draft: ProspectApproach, tally: BatchSending): Promise<void> {
	await markApproach(supabase, draft.id, approachStates.failed);
	tally.failed++;
}

function holdForLater(tally: BatchSending): void {
	tally.leftForLater++;
}

function markUnconfigured(tally: BatchSending): void {
	tally.isEmailUnconfigured = true;
	holdForLater(tally);
}
