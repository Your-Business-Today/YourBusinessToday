import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { addressCallEmail, callEmailSubject, undeliveredCallEmailSubject } from '$lib/data/phoneLines/callEmailAddressing';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { callMessageEmailHtml } from '$lib/server/email/callMessageEmail';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { findPhoneLineByNumber } from '../calls/findPhoneLineByNumber';

/** What became of a call's email: sent (to whom), no line held on the number called, or not sent. */
export type CallEmailResult = { delivery: EmailDelivery | typeof noLineHeld; sentTo: string | null };

/** The delivery of a call to a number no line holds, so there is nobody to email. */
export const noLineHeld = 'no_line';

const callsMailbox = 'calls@yourbusiness.today';
const charactersAnAddressCannotHoldInAName = /["\\<>\r\n]/g;

/** Who a line's call emails come from: Ellie, in the company's name, from YBT's own calls mailbox. */
export function callEmailSender(line: PhoneLine): string {
	const companyName = line.companyName.replace(charactersAnAddressCannotHoldInAName, '').trim();
	return `"Ellie - ${companyName} calls" <${callsMailbox}>`;
}

async function sendToLine(line: PhoneLine, report: CallReport): Promise<CallEmailResult> {
	const addressing = addressCallEmail(line, report);
	const subject = callEmailSubject(line.companyName, report, addressing);
	const email = { from: callEmailSender(line), replyTo: addressing.to, html: callMessageEmailHtml(line, report) };
	const copy = addressing.copyTo ?? undefined;
	const delivery = await sendTransactionalEmail({ ...email, to: addressing.to, cc: copy, subject });
	const canFallBack = delivery === emailDeliveries.failed && addressing.to !== line.mailbox;
	if (!canFallBack) return { delivery, sentTo: delivery === emailDeliveries.sent ? addressing.to : null };
	console.error('Call email refused, sent to the line mailbox instead', { callId: report.callId, refused: addressing.to });
	const fallbackSubject = undeliveredCallEmailSubject(addressing.to, subject);
	const fallback = await sendTransactionalEmail({ ...email, to: line.mailbox, subject: fallbackSubject });
	return { delivery: fallback, sentTo: fallback === emailDeliveries.sent ? line.mailbox : null };
}

/**
 * Emails the team of the line a call was made to, once the voice agent has reported the call ended. The log names the
 * call and what became of its email, never the caller's number or what was said.
 */
export async function sendCallEmail(service: SupabaseClient, report: CallReport): Promise<CallEmailResult> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null) {
		console.error('Call email not sent: no line holds the number called', { callId: report.callId });
		return { delivery: noLineHeld, sentTo: null };
	}
	const result = await sendToLine(line, report);
	const outcome = { callId: report.callId, line: line.lineCode, delivery: result.delivery, sentTo: result.sentTo };
	const isSent = result.delivery === emailDeliveries.sent;
	const writeToLog = isSent ? console.log : console.error;
	writeToLog(isSent ? 'Call email sent' : 'Call email NOT sent', outcome);
	return result;
}
