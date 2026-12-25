import type { SupabaseClient } from '@supabase/supabase-js';
import { clientConfirmationChannels, clientConfirmationText, confirmationNumberOf, isCallOutToConfirm } from '$lib/data/phoneLines/clientConfirmation';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { holdClientConfirmation, markClientConfirmationSent, readClientConfirmationChannel } from './clientConfirmations';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { CallerTextKinds, sendCallerText } from '../callOuts/sendCallerText';

async function textTheCaller(service: SupabaseClient, line: PhoneLine, report: CallReport, number: string): Promise<boolean> {
	const isFirstReport = await holdClientConfirmation(service, line.id, report.callId, clientConfirmationChannels.text);
	if (!isFirstReport) return false;
	const body = clientConfirmationText(line.companyName);
	const text = { phoneLineId: line.id, lineNumber: line.number, agentCallId: report.callId, kind: CallerTextKinds.taken, to: number, body };
	const isSent = await sendCallerText(service, text);
	if (!isSent) return false;
	await markClientConfirmationSent(service, report.callId);
	return true;
}

async function confirmOnLine(service: SupabaseClient, report: CallReport): Promise<boolean> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null || report.callId === '') return false;
	const { ringing } = line;
	const isCallOut = isCallOutToConfirm(report, ringing.isCallOutLine);
	const number = confirmationNumberOf(report);
	if (!isCallOut || number === null) return false;
	const channel = await readClientConfirmationChannel(service, line.id);
	if (channel !== clientConfirmationChannels.text) return false;
	return textTheCaller(service, line, report, number);
}

/**
 * Once a call ends, texts the caller of a call-out on a line set to confirm by text that the team has their details.
 * Every line is off until its company chooses. A failure is logged with the call's id alone and never breaks the call
 * email. Answers whether a confirmation was sent.
 */
export async function confirmCallOut(service: SupabaseClient, report: CallReport): Promise<boolean> {
	return confirmOnLine(service, report).catch((failure: unknown) => {
		console.error('call-out confirmation not sent', report.callId, failure instanceof Error ? failure.message : String(failure));
		return false;
	});
}
