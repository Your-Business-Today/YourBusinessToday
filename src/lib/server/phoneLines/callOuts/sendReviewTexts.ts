import type { SupabaseClient } from '@supabase/supabase-js';
import { reviewText } from '$lib/data/phoneLines/callOuts/callerTextWords';
import { detailsKeptSince, finishedInReviewWindow, isDaytimeInTheUk } from '$lib/data/phoneLines/callOuts/reviewTextTiming';
import { callOutColumns, callOutTable, parseCallOut } from './callOutRecord';
import { CallerTextKinds, sendCallerText, type CallerText } from './sendCallerText';

type Row = Record<string, unknown>;

function reviewTextFor(row: Row): CallerText | null {
	const { phoneLineId, lineNumber, agentCallId, companyName, acceptedBy, callerNumber } = parseCallOut(row);
	const { review_link: reviewLink } = row.line as Row;
	if (typeof reviewLink !== 'string' || acceptedBy === null || callerNumber === null) return null;
	const body = reviewText(companyName, acceptedBy, reviewLink);
	return { phoneLineId, lineNumber, agentCallId, kind: CallerTextKinds.review, to: callerNumber, body };
}

async function readReviewTextsDue(service: SupabaseClient, now: Date): Promise<CallerText[]> {
	const window = finishedInReviewWindow(now);
	const { data, error } = await service
		.from(callOutTable)
		.select(callOutColumns)
		.eq('has_agreed_to_review', true)
		.eq('has_complaint', false)
		.is('review_texted_at', null)
		.gte('finished_at', window.from.toISOString())
		.lte('finished_at', window.until.toISOString());
	if (error) throw error;
	const texts = (data ?? []).map((row) => reviewTextFor(row as unknown as Row));
	return texts.filter((text): text is CallerText => text !== null);
}

async function askOnce(service: SupabaseClient, text: CallerText, now: Date): Promise<boolean> {
	const asked = { review_texted_at: now.toISOString() };
	const { data, error } = await service.from(callOutTable).update(asked).eq('agent_call_id', text.agentCallId).is('review_texted_at', null).select('id');
	if (error) throw error;
	const isFirstAsking = (data ?? []).length > 0;
	return isFirstAsking && sendCallerText(service, text);
}

/**
 * Asks for a review, once and in the daytime, of each caller who agreed to it on the call and whose call-out was
 * finished without a complaint, on a line that holds a review link. Answers how many texts went.
 */
export async function sendReviewTexts(service: SupabaseClient, now: Date): Promise<number> {
	if (!isDaytimeInTheUk(now)) return 0;
	const texts = await readReviewTextsDue(service, now);
	const outcomes = await Promise.all(texts.map((text) => askOnce(service, text, now)));
	return outcomes.filter((isSent) => isSent).length;
}

/** Blanks the message and the caller's number on call-outs past the days they are kept, leaving who attended and when. */
export async function blankOldCallOuts(service: SupabaseClient, now: Date): Promise<void> {
	const blank = { message: '', caller_number: null };
	const { error } = await service.from(callOutTable).update(blank).lt('taken_at', detailsKeptSince(now).toISOString()).neq('message', '');
	if (error) throw error;
}
