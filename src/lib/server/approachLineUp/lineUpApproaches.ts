import type { SupabaseClient } from '@supabase/supabase-js';
import { clearLinedUp, readLinedUp, writeLinedUp } from './lineUpWriter';
import { emailOrderOf, emailedFirmOf } from '$lib/data/approachRanking/readyOrder';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { notLinedUp, type LineUpOutcome } from '$lib/data/approaches/describeLineUp';
import { readReadyOrder } from '$lib/server/approachRanking/readReadyOrder';
import { readTodaysSending } from '$lib/server/approaches/readTodaysSending';
import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';

/** The firm the email ready for the firm asked for is addressed to; or why there is none to line up. */
async function findEmailedFirm(supabase: SupabaseClient, companyNumberAsked: string): Promise<{ emailedFirm: string } | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const ready = await readReadyOrder(supabase);
	const firm = ready.find((facts) => facts.companyNumber === companyNumber) ?? null;
	return firm === null ? notLinedUp.notReady : { emailedFirm: emailedFirmOf(firm) };
}

/** Lines up the email ready for a firm, or for the firms it is linked with, to go in the hourly sendings. Only a person does this, on the Pipeline. */
export async function lineUpFirm(supabase: SupabaseClient, companyNumberAsked: string, staffId: string): Promise<LineUpOutcome | string> {
	const found = await findEmailedFirm(supabase, companyNumberAsked);
	if (typeof found === 'string') return found;
	return { linedUp: await writeLinedUp(supabase, [found.emailedFirm], staffId), stoodDown: 0 };
}

/** Takes the email ready for a firm back out of the hourly sendings; it stays at Ready to send. */
export async function standDownFirm(supabase: SupabaseClient, companyNumberAsked: string): Promise<LineUpOutcome | string> {
	const found = await findEmailedFirm(supabase, companyNumberAsked);
	if (typeof found === 'string') return found;
	return { linedUp: 0, stoodDown: await clearLinedUp(supabase, [found.emailedFirm]) };
}

/** Lines up the emails at the top of the ranking, as many as can still go today, counting those lined up already. */
export async function lineUpTodays(supabase: SupabaseClient, staffId: string): Promise<LineUpOutcome> {
	const [ready, today, alreadyLinedUp] = await Promise.all([readReadyOrder(supabase), readTodaysSending(supabase), readLinedUp(supabase)]);
	const roomToday = roomLeftToday(today.limit, today.sentToday);
	const roomToLineUp = Math.max(0, roomToday - alreadyLinedUp.size);
	const notYetLinedUp = emailOrderOf(ready).filter((emailedFirm) => !alreadyLinedUp.has(emailedFirm));
	return { linedUp: await writeLinedUp(supabase, notYetLinedUp.slice(0, roomToLineUp), staffId), stoodDown: 0 };
}
