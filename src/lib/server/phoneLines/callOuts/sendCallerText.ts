import type { SupabaseClient } from '@supabase/supabase-js';
import { isWithinMonthlySpending, monthStartedAt, textPartsIn } from '$lib/data/phoneLines/callOuts/callerTextSpending';
import { clientConfirmationChannels } from '$lib/data/phoneLines/clientConfirmation';
import { readClientConfirmationChannel } from '../calls/clientConfirmations';
import { sendTexts } from '../calls/twilioTexts';

const callerTextTable = 'phone_line_caller_texts';

/** What a text to a caller tells them: their call was taken, an engineer accepted it, or a review is asked for. */
export const CallerTextKinds = { taken: 'taken', accepted: 'accepted', review: 'review' } as const;

export type CallerText = {
	phoneLineId: string;
	lineNumber: string;
	agentCallId: string;
	kind: (typeof CallerTextKinds)[keyof typeof CallerTextKinds];
	to: string;
	body: string;
};

async function countTextsThisMonth(service: SupabaseClient, now: Date): Promise<number> {
	const monthStart = monthStartedAt(now).toISOString();
	const { data, error } = await service.from(callerTextTable).select('text_parts').gte('texted_at', monthStart);
	if (error) throw error;
	return (data ?? []).reduce((total, { text_parts }) => total + Number(text_parts), 0);
}

async function recordSpending(service: SupabaseClient, text: CallerText): Promise<void> {
	const row = { phone_line_id: text.phoneLineId, agent_call_id: text.agentCallId, kind: text.kind, text_parts: textPartsIn(text.body) };
	const { error } = await service.from(callerTextTable).insert(row);
	if (error) throw error;
}

/**
 * Texts a caller from the line's own number, when the line is set to text its callers and the month's limit across
 * every line has room. The spending is recorded before the text goes, so the limit is never passed. Answers whether
 * the text was sent.
 */
export async function sendCallerText(service: SupabaseClient, text: CallerText): Promise<boolean> {
	const channel = await readClientConfirmationChannel(service, text.phoneLineId);
	if (channel !== clientConfirmationChannels.text) return false;
	const textsThisMonth = await countTextsThisMonth(service, new Date());
	if (!isWithinMonthlySpending(textsThisMonth, text.body)) {
		console.error("text to a caller not sent: the month's limit is reached", text.agentCallId);
		return false;
	}
	await recordSpending(service, text);
	const sentCount = await sendTexts(text.lineNumber, [{ to: text.to, body: text.body }]);
	return sentCount > 0;
}
