import type { SupabaseClient } from '@supabase/supabase-js';
import { callOutMessageText, withCallOutLink } from '$lib/data/phoneLines/callOutMessageText';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import { clientConfirmationChannels, isCallOutToConfirm } from '$lib/data/phoneLines/clientConfirmation';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { callOutLink, openCallOut } from '../callOuts/openCallOut';
import { readClientConfirmationChannel } from './clientConfirmations';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { textTheTeam } from './textTheTeam';
import { sendTexts, type TextMessage } from './twilioTexts';

async function textsWithLinks(service: SupabaseClient, line: PhoneLine, report: CallReport, message: string): Promise<TextMessage[]> {
	const isCallOut = report.callId !== '' && isCallOutToConfirm(report, true);
	if (!isCallOut) return [];
	const channel = await readClientConfirmationChannel(service, line.id);
	if (channel !== clientConfirmationChannels.text) return [];
	const engineers = await openCallOut(service, line, report, message);
	return engineers.map((engineer) => ({ to: engineer.number, body: withCallOutLink(message, callOutLink(engineer)) }));
}

/**
 * Texts everyone a call-out line rings first the message the voice agent took, once the call has ended, so the whole
 * call-out team knows of it whoever rings the caller back. Where the line texts its callers, each engineer's text
 * carries a link of their own to accept the call-out by; a link that cannot be made never holds the message back. Any
 * other line sends no text. Answers how many were sent.
 */
export async function textCallOutMessage(service: SupabaseClient, report: CallReport): Promise<number> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null) return 0;
	const { ringing } = line;
	if (!ringing.isCallOutLine) return 0;
	const message = callOutMessageText(line.name, report);
	const texts = await textsWithLinks(service, line, report, message).catch((failure: unknown) => {
		console.error('call-out link not made', report.callId, failure instanceof Error ? failure.message : String(failure));
		return [];
	});
	return texts.length === 0 ? textTheTeam(line, message) : sendTexts(line.number, texts);
}
