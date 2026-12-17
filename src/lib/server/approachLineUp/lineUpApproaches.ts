import type { SupabaseClient } from '@supabase/supabase-js';
import { clearLinedUp, readLinedUp, writeLinedUp } from './lineUpWriter';
import { emailOrderOf, emailedFirmOf } from '$lib/data/approachRanking/readyOrder';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { describeTickedNotReady, describeTooManyTicked, notLinedUp, type LineUpOutcome } from '$lib/data/approaches/describeLineUp';
import { mostRowsShown } from '$lib/data/pipeline/pipelineView';
import { readReadyOrder } from '$lib/server/approachRanking/readReadyOrder';
import { readTodaysSending } from '$lib/server/approaches/readTodaysSending';
import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
import { limitAtPace } from '$lib/data/approaches/sendingPace';
import { noDayAsked, validateSendOn, type SendOnAsked } from '$lib/data/approaches/sendOnDay';
import { readApproachSending } from '$lib/server/approaches/approachSending';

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

/** The emails ready for the firms ticked, each once; or why the whole lot is refused. */
async function findTickedEmails(supabase: SupabaseClient, companyNumbersAsked: string[]): Promise<{ emailedFirms: string[] } | string> {
	if (companyNumbersAsked.length === 0) return notLinedUp.noneTicked;
	if (companyNumbersAsked.length > mostRowsShown) return describeTooManyTicked(mostRowsShown);
	const companyNumbers = companyNumbersAsked.map(normaliseCompanyNumber);
	const notANumber = companyNumbers.map(validateCompanyNumber).find((problem) => problem !== null) ?? null;
	if (notANumber !== null) return notANumber;
	const ready = await readReadyOrder(supabase);
	const emailedFirmByCompany = new Map(ready.map((facts) => [facts.companyNumber, emailedFirmOf(facts)]));
	const notReadyCount = companyNumbers.filter((companyNumber) => !emailedFirmByCompany.has(companyNumber)).length;
	if (notReadyCount > 0) return describeTickedNotReady(notReadyCount);
	return { emailedFirms: [...new Set(companyNumbers.map((companyNumber) => emailedFirmByCompany.get(companyNumber) ?? companyNumber))] };
}

/** Lines up the emails ready for every firm a person ticked on the Pipeline, or their Claude named on their word, all or none: to go at the next sending, or held until the UK day and time asked. */
export async function lineUpTickedFirms(supabase: SupabaseClient, companyNumbersAsked: string[], staffId: string, sendOnAsked: SendOnAsked = noDayAsked): Promise<LineUpOutcome | string> {
	const day = validateSendOn(sendOnAsked, new Date());
	if (typeof day === 'string') return day;
	const found = await findTickedEmails(supabase, companyNumbersAsked);
	if (typeof found === 'string') return found;
	return { linedUp: await writeLinedUp(supabase, found.emailedFirms, staffId, day.sendOn), stoodDown: 0, sendOn: day.sendOn };
}

/** Takes the email ready for a firm back out of the hourly sendings; it stays at Ready to send. */
export async function standDownFirm(supabase: SupabaseClient, companyNumberAsked: string): Promise<LineUpOutcome | string> {
	const found = await findEmailedFirm(supabase, companyNumberAsked);
	if (typeof found === 'string') return found;
	return { linedUp: 0, stoodDown: await clearLinedUp(supabase, [found.emailedFirm]) };
}

/** Lines up the emails at the top of the ranking, as many as can still go today at the pace set, counting those lined up already. */
export async function lineUpTodays(supabase: SupabaseClient, staffId: string): Promise<LineUpOutcome> {
	const [ready, today, alreadyLinedUp, sending] = await Promise.all([readReadyOrder(supabase), readTodaysSending(supabase), readLinedUp(supabase), readApproachSending(supabase)]);
	const roomToday = roomLeftToday(limitAtPace(today.limit, sending.dailyPace), today.sentToday);
	const roomToLineUp = Math.max(0, roomToday - alreadyLinedUp.size);
	const notYetLinedUp = emailOrderOf(ready).filter((emailedFirm) => !alreadyLinedUp.has(emailedFirm));
	return { linedUp: await writeLinedUp(supabase, notYetLinedUp.slice(0, roomToLineUp), staffId), stoodDown: 0 };
}
