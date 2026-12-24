import type { CallReport } from './callReport';
import { isDetailYes, isUrgentCall } from './callReportWords';

/** How a line confirms a call-out to the caller once Ellie has taken it: not at all, or by text. WhatsApp waits on a sender Meta approves. */
export const clientConfirmationChannels = { off: 'off', text: 'text', whatsapp: 'whatsapp' } as const;

export type ClientConfirmationChannel = (typeof clientConfirmationChannels)[keyof typeof clientConfirmationChannels];

/** The channels a line may be set to today: WhatsApp is held by the column but refused until it is built. */
export const clientConfirmationChannelsOffered: ClientConfirmationChannel[] = [clientConfirmationChannels.off, clientConfirmationChannels.text];

/** What each channel is called on the page. */
export const clientConfirmationChannelNames: Record<ClientConfirmationChannel, string> = {
	off: 'No confirmation',
	text: 'A text to the caller',
	whatsapp: 'A WhatsApp message to the caller'
};

const callTypeDetail = 'call_type';
const mobileForTextsDetail = 'mobile_for_texts';
const reviewAgreedDetail = 'review_text_agreed';
const callbackDetail = 'callback_number';
const callTypesWithNothingToConfirm = new Set(['sales call', 'wrong number or recorded message', 'no message left']);
const ukMobile = /^\+447[0-9]{9}$/;
const ukMobileWrittenLocally = /^07[0-9]{9}$/;

/** A call-out the caller should hear was taken: an urgent call, or any message taken on a call-out line, never a sales call or silence. */
export function isCallOutToConfirm(report: CallReport, isCallOutLine: boolean): boolean {
	const callType = (report.details[callTypeDetail] ?? '').trim().toLowerCase();
	const isMessageTaken = report.transcript.trim() !== '' && !callTypesWithNothingToConfirm.has(callType);
	return isMessageTaken && (isUrgentCall(report) || isCallOutLine);
}

function ukMobileOf(given: string): string | null {
	const number = given.replace(/[\s()-]/g, '');
	if (ukMobile.test(number)) return number;
	return ukMobileWrittenLocally.test(number) ? `+44${number.slice(1)}` : null;
}

/** The UK mobile to text: the one the caller gave for texts, else their callback number, else the one they rang from; null when none can take a text. */
export function confirmationNumberOf(report: CallReport): string | null {
	const given = [report.details[mobileForTextsDetail], report.details[callbackDetail], report.caller];
	const mobiles = given.map((number) => ukMobileOf(number ?? ''));
	return mobiles.find((mobile) => mobile !== null) ?? null;
}

/** Whether the caller told the voice agent they may be texted afterwards for a review: anything but a yes is a no. */
export function hasAgreedToReviewText(report: CallReport): boolean {
	return isDetailYes(report, reviewAgreedDetail);
}

/** What the caller is sent: who took the call and that the team has their details. It never promises a time, as Ellie never does. */
export function clientConfirmationText(companyName: string): string {
	return `${companyName}: thank you for your call. We have your details and the team will come back to you as soon as they can. Please do not reply to this message.`;
}
