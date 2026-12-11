import { validateIsoDate } from '$lib/data/books/isoDate';
import { isEmailShaped } from '$lib/data/emailShape';
import { validateRecordId } from '$lib/data/isUuid';
import { invoiceIdsGiven } from '$lib/data/books/chases/chaseInvoiceIds';
import type { ChaserDraftInput } from './chaserDraft';
import { chaserLimits, chaserRefusals } from './chaserRules';

const isLeftOut = (candidate: unknown) => candidate === undefined || candidate === null || candidate === '';

function wordsRefusal(subject: string, body: string): string | null {
	if (subject === '') return chaserRefusals.noSubject;
	if (subject.length > chaserLimits.longestSubject) return chaserRefusals.subjectTooLong;
	if (body === '') return chaserRefusals.noBody;
	if (body.length > chaserLimits.longestBody) return chaserRefusals.bodyTooLong;
	return null;
}

function sendToOf(candidate: unknown): string | null | { refusal: string } {
	if (isLeftOut(candidate)) return null;
	const sendTo = String(candidate).trim();
	const isAddress = sendTo.length <= chaserLimits.longestSendTo && isEmailShaped(sendTo);
	return isAddress ? sendTo : { refusal: chaserRefusals.sendToNotAnAddress };
}

const nextChaseRefusal = (candidate: unknown) => (isLeftOut(candidate) ? null : validateIsoDate('nextChaseOn', candidate));

/** The chaser as given, each value checked against its column, or the first refusal naming the field. */
export function readChaserDraftInput(fields: Record<string, unknown>): ChaserDraftInput | string {
	const customerId = String(fields.customerId ?? '');
	const [subject, body] = [String(fields.subject ?? '').trim(), String(fields.body ?? '').trim()];
	const refusal = validateRecordId('customerId', customerId) ?? wordsRefusal(subject, body) ?? nextChaseRefusal(fields.nextChaseOn);
	if (refusal !== null) return refusal;
	const sendTo = sendToOf(fields.sendTo);
	if (sendTo !== null && typeof sendTo === 'object') return sendTo.refusal;
	const invoiceIds = invoiceIdsGiven(fields.invoiceIds);
	if (typeof invoiceIds === 'string') return invoiceIds;
	const nextChaseOn = isLeftOut(fields.nextChaseOn) ? null : (fields.nextChaseOn as string);
	return { customerId, invoiceIds, sendTo, subject, body, nextChaseOn };
}
