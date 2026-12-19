import { blankLineDraft, fieldsOfLines, linesTotal, type BillingLineDraft } from './billingLineDraft';
import { monthOfDay, shiftMonth } from './monthKey';
import { BillingCovers, BillingFrequencies, type BillingCover, type BillingFrequency } from './billingSchedule';
import type { ScheduleToSummarise } from './billingScheduleSummary';
import type { InvoiceLineInput } from './invoiceLineRules';
import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';
import type { MoneyWithVat } from '$lib/data/vat/lineVat';

/** A schedule as the form holds it: its settings and lines as typed, an empty box meaning none. */
export type BillingScheduleDraft = {
	title: string;
	frequency: BillingFrequency;
	nextInvoiceDate: string;
	covers: BillingCover;
	paymentTermsDays: string;
	sendsByItself: boolean;
	notes: string;
	endsOn: string;
	lines: BillingLineDraft[];
};

const leftEmpty = '';

const firstOfTheMonth = '01';

const nextMonth = 1;

/** A new schedule: monthly in advance from the first of next month, with one line, and sending left for the person to tick. */
export function blankScheduleDraft(today: string, incomeAccountId: string, vat: LineVatChoice): BillingScheduleDraft {
	return {
		title: 'Monthly fees',
		frequency: BillingFrequencies.monthly,
		nextInvoiceDate: `${shiftMonth(monthOfDay(today), nextMonth)}-${firstOfTheMonth}`,
		covers: BillingCovers.inAdvance,
		paymentTermsDays: leftEmpty,
		sendsByItself: false,
		notes: leftEmpty,
		endsOn: leftEmpty,
		lines: [blankLineDraft(incomeAccountId, vat)]
	};
}

/** A line of a schedule the books hold, and whether it buys receptionist minutes. */
type LineOfAHeldSchedule = InvoiceLineInput & { buysReceptionistMinutes?: boolean };

/** A schedule the books hold, as the form shows it to be changed. */
export function draftOfSchedule(schedule: Omit<ScheduleToSummarise, 'lines'> & { lines: LineOfAHeldSchedule[] }): BillingScheduleDraft {
	const { title, frequency, nextInvoiceDate, covers, sendsByItself, notes } = schedule;
	return {
		title,
		frequency,
		nextInvoiceDate,
		covers,
		sendsByItself,
		notes,
		paymentTermsDays: schedule.paymentTermsDays === null ? leftEmpty : String(schedule.paymentTermsDays),
		endsOn: schedule.endsOn ?? leftEmpty,
		lines: schedule.lines.map((line) => ({
			description: line.description,
			quantity: String(line.quantity),
			unitPrice: String(line.unitPrice),
			incomeAccountId: line.incomeAccountId,
			costCentreId: line.costCentreId ?? leftEmpty,
			vatRate: line.vatRate,
			buysReceptionistMinutes: line.buysReceptionistMinutes ?? false
		}))
	};
}

/** What the lines come to as typed, or null while a figure is not yet a number. */
export function draftTotal(draft: BillingScheduleDraft): MoneyWithVat | null {
	return linesTotal(draft.lines);
}

/**
 * The settings and lines as create_billing_schedule and update_billing_schedule take them. An empty box is none, and
 * every figure goes as it was typed, for the service to refuse by name when its column cannot hold it.
 */
export function fieldsOfDraft(draft: BillingScheduleDraft): Record<string, unknown> {
	const { paymentTermsDays, endsOn, lines, ...settings } = draft;
	return {
		...settings,
		paymentTermsDays: paymentTermsDays === leftEmpty ? null : Number(paymentTermsDays),
		endsOn: endsOn === leftEmpty ? null : endsOn,
		lines: fieldsOfLines(lines)
	};
}
