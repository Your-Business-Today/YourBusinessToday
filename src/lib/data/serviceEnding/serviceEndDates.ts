import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { lastYearWithKnownBankHolidays } from './englandBankHolidays';
import { businessDaysAfter } from './businessDays';
import type { ExitTerms } from './exitTerms';

/** What the dates are worked out from: the end date, the day it was recorded and the last invoice the schedules raise. */
export type ServiceEnding = { endsOn: string; noticeOn: string; lastInvoiceOn: string };

/** Every date the confirmation commits to, each worked out from the signed schedule's periods. */
export type ServiceEndDates = ServiceEnding & {
	exportUntil: string;
	finalExportBy: string;
	deletionOn: string;
	accountsCloseOn: string;
	deletionDaysAfterExport: number;
};

/** The dates the confirmation gives, or the sentence saying why they cannot be worked out yet. */
export function workOutServiceEndDates(ending: ServiceEnding, terms: ExitTerms): ServiceEndDates | string {
	const finalExportBy = businessDaysAfter(ending.endsOn, terms.finalExportBusinessDays);
	if (finalExportBy === null) {
		return `The final export falls after ${lastYearWithKnownBankHolidays}, whose bank holidays are not listed yet, so its date is not worked out.`;
	}
	const exportUntil = isoDateDaysFrom(ending.endsOn, terms.selfServiceExportDays);
	return {
		...ending,
		exportUntil,
		finalExportBy,
		deletionOn: isoDateDaysFrom(finalExportBy, terms.deletionDaysAfterExport),
		accountsCloseOn: exportUntil,
		deletionDaysAfterExport: terms.deletionDaysAfterExport
	};
}
