import type { SupabaseClient } from '@supabase/supabase-js';
import { approachEmailOf } from './approachEmail';
import { approachReplyAddress } from '$lib/server/receivedReplies/inboundEmailSettings';
import { approachStates } from '$lib/data/approaches/approachRules';
import { markApproach } from './approachWriter';
import { firmsToCover, isRegardingFirms, type LinkGroups } from '$lib/data/prospectLinks/linkGroups';
import { noneSent, type SendingTally } from '$lib/data/approaches/describeSending';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { readLinkGroups } from '$lib/server/prospectLinks/readLinkGroups';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import { readApproachPicture } from './pictures/pictureWriter';
import { readTodaysSending, type TodaysSending } from './readTodaysSending';
import { recordApproachOnLead } from './recordApproachOnLead';
import { roomLeftToday, sendingLimitChoices, type SendingLimitChoice } from '$lib/data/approaches/sendingWarmUp';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

type Sending = { supabase: SupabaseClient; actorId: string; suppressed: Set<string>; companies: Map<string, RegisterCompany>; room: number; tally: SendingTally };

type Standing = { groups: LinkGroups; suppressed: Set<string> };

/**
 * Sends the emails given, as many as today's limit still allows while the sending address warms up, or every one when
 * a person chose to go over it, from YBT's own address. Only an email written from its
 * firm's research and regarding exactly the firms its own is linked with now goes, one to a firm; a firm that asked to
 * be left alone is withheld. Each email that goes is logged on the lead of every firm it is regarding, in the name of
 * whoever drafted it, or of whoever sent it when nobody is recorded as its drafter. Emails the cap held back stay
 * ready for another day.
 */
export async function sendApproaches(supabase: SupabaseClient, drafts: ProspectApproach[], actorId: string, limitChoice: SendingLimitChoice = sendingLimitChoices.safe): Promise<SendingTally> {
	const [today, suppressed, groups] = await Promise.all([readTodaysSending(supabase), readSuppressedCompanies(supabase), readLinkGroups(supabase)]);
	const sendable = latestToEachFirm(drafts.filter(isWrittenFromResearch)).filter((draft) => isWrittenForLinkedFirms(draft, { groups, suppressed }));
	const companies = await readRegisterCompaniesByNumber(supabase, sendable.flatMap(firmsRegarded));
	const tally = { ...noneSent };
	const sending = { supabase, actorId, suppressed, companies, room: roomFor(today, limitChoice), tally };
	for (const draft of sendable) await sendOne(sending, draft);
	return tally;
}

function roomFor(today: TodaysSending, limitChoice: SendingLimitChoice): number {
	if (limitChoice === sendingLimitChoices.overridden) return Number.POSITIVE_INFINITY;
	return roomLeftToday(today.limit, today.sentToday);
}

function isWrittenFromResearch(draft: ProspectApproach): boolean {
	const isWaiting = draft.state === approachStates.drafted || draft.state === approachStates.failed;
	return isWaiting && draft.paragraphFindings !== null;
}

function isWrittenForLinkedFirms(draft: ProspectApproach, { groups, suppressed }: Standing): boolean {
	return isRegardingFirms(draft.coveredCompanyNumbers, firmsToCover(draft.companyNumber, groups, suppressed));
}

function firmsRegarded(draft: ProspectApproach): string[] {
	return [draft.companyNumber, ...draft.coveredCompanyNumbers];
}

function latestToEachFirm(drafts: ProspectApproach[]): ProspectApproach[] {
	const byFirm = new Map(drafts.map((draft) => [draft.companyNumber, draft]));
	return [...byFirm.values()];
}

async function sendOne(sending: Sending, draft: ProspectApproach): Promise<void> {
	const { supabase, tally, suppressed, companies } = sending;
	if (suppressed.has(draft.companyNumber)) return withhold(supabase, draft, tally);
	const isOverCap = tally.sent >= sending.room;
	if (isOverCap || tally.isEmailUnconfigured) return holdForLater(tally);
	const firmName = companies.get(draft.companyNumber)?.name ?? draft.firmName;
	const picture = await readApproachPicture(supabase, draft.id);
	const delivery = await sendTransactionalEmail(approachEmailOf({ ...draft, firmName }, approachReplyAddress(), picture));
	if (delivery === emailDeliveries.skipped) return markUnconfigured(tally);
	if (delivery === emailDeliveries.failed) return failed(supabase, draft, tally);
	await markApproach(supabase, draft.id, approachStates.sent);
	tally.sent++;
	const creditedTo = draft.draftedBy ?? sending.actorId;
	const regarded = firmsRegarded(draft).flatMap((companyNumber) => companies.get(companyNumber) ?? []);
	for (const company of regarded) await recordApproachOnLead(supabase, draft, company, creditedTo);
}

async function withhold(supabase: SupabaseClient, draft: ProspectApproach, tally: SendingTally): Promise<void> {
	await markApproach(supabase, draft.id, approachStates.withheld);
	tally.withheld++;
}

async function failed(supabase: SupabaseClient, draft: ProspectApproach, tally: SendingTally): Promise<void> {
	await markApproach(supabase, draft.id, approachStates.failed);
	tally.failed++;
}

function holdForLater(tally: SendingTally): void {
	tally.leftForLater++;
}

function markUnconfigured(tally: SendingTally): void {
	tally.isEmailUnconfigured = true;
	holdForLater(tally);
}
