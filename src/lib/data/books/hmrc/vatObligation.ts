/** Whether HMRC still expects a return for the period, as books_vat_obligations keeps it (migration 0499). */
export const VatObligationStatus = { open: 'open', fulfilled: 'fulfilled' } as const;
export type VatObligationStatus = (typeof VatObligationStatus)[keyof typeof VatObligationStatus];

/** One period HMRC expects a VAT return for, as it last gave it: the key a return is sent under, its dates and where it stands. */
export type VatObligation = {
	periodKey: string;
	periodStart: string;
	periodEnd: string;
	dueOn: string;
	status: VatObligationStatus;
	receivedOn: string | null;
};

/** The limits of books_vat_obligations, which every obligation HMRC gives is checked against before it is kept. */
export const vatObligationLimits = { longestPeriodKey: 4 } as const;

const hmrcStatusLetters: Record<string, VatObligationStatus> = { O: VatObligationStatus.open, F: VatObligationStatus.fulfilled };
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

/** One obligation as HMRC's VAT API answers it, before it is checked. */
export type HmrcObligation = { periodKey?: unknown; start?: unknown; end?: unknown; due?: unknown; status?: unknown; received?: unknown };

/** The obligation HMRC gave, or why it cannot be kept: HMRC's answer is checked like any other input before it is stored. */
export function vatObligationFromHmrc(given: HmrcObligation): VatObligation | string {
	const status = hmrcStatusLetters[String(given.status)];
	if (status === undefined) return `HMRC gave an obligation status of ${String(given.status)}, which is neither O nor F.`;
	const periodKey = typeof given.periodKey === 'string' ? given.periodKey : '';
	const isPeriodKeyKept = periodKey.length > 0 && periodKey.length <= vatObligationLimits.longestPeriodKey;
	if (!isPeriodKeyKept) return `HMRC gave a period key of "${periodKey}", which is not 1 to ${vatObligationLimits.longestPeriodKey} characters.`;
	const dates = [given.start, given.end, given.due];
	const hasEveryDate = dates.every((date) => typeof date === 'string' && isoDate.test(date));
	if (!hasEveryDate) return `HMRC gave period ${periodKey} without a start, end and due date.`;
	const receivedOn = typeof given.received === 'string' && isoDate.test(given.received) ? given.received : null;
	const [periodStart, periodEnd, dueOn] = dates as string[];
	return { periodKey, periodStart, periodEnd, dueOn, status, receivedOn };
}

/** The open obligation for exactly the period, which a return for it is sent under, or null when HMRC expects none. */
export function openObligationFor(obligations: VatObligation[], period: { start: string; end: string }): VatObligation | null {
	const isThisPeriod = (obligation: VatObligation) => obligation.periodStart === period.start && obligation.periodEnd === period.end;
	return obligations.find((obligation) => isThisPeriod(obligation) && obligation.status === VatObligationStatus.open) ?? null;
}
