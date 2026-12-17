import { vatBoxLinesOf, vatNetWords } from '$lib/data/books/vatReturn/vatBoxLines';
import type { VatReturnReading } from '$lib/server/books/vatReturn/vatReturnReading';
import { receiptWordsOf, type VatSubmissionReceipt } from '$lib/data/books/hmrc/vatSubmission';
import type { FiledVatReturn } from '$lib/server/books/vatReturn/filedVatReturns';

export function describeVatReturn(organisationName: string, reading: VatReturnReading): string {
	const { period, filed } = reading;
	const standing = filed === null ? 'not marked filed' : `marked filed at ${filed.filedAt}; the period is locked`;
	const boxes = vatBoxLinesOf(reading.boxes).map(({ box, label, figure }) => `Box ${box}: ${label}, ${figure}`);
	return `${organisationName}'s VAT return for ${period.start} to ${period.end}, ${standing}:\n${boxes.join('\n')}`;
}

export function describeFiledVatReturns(organisationName: string, filedReturns: FiledVatReturn[], receipts: Map<string, VatSubmissionReceipt>): string {
	if (filedReturns.length === 0) return `${organisationName} has marked no VAT return filed; every period is open.`;
	const lines = filedReturns.map((filed) => {
		const withHmrc = receiptWordsOf(receipts.get(filed.id) ?? null);
		return `- ${filed.periodStart} to ${filed.periodEnd}: ${vatNetWords(filed.boxes)}, marked filed at ${filed.filedAt}; ${withHmrc}`;
	});
	return `${organisationName}'s filed VAT returns, latest first; nothing dated in these periods can change:\n${lines.join('\n')}`;
}
