import { describeMonth, monthOfDay } from '$lib/data/books/monthKey';
import { consultingMailbox } from '$lib/data/emailToSendRules';
import { dayInWords } from './dayInWords';
import type { ServiceEndDates } from './serviceEndDates';
import type { ServiceEndEmail } from './serviceEndConfirmation';

/** Who the email greets and which organisation's service it confirms the end of. */
export type ServiceEndAddressee = { contactName: string; organisationName: string };

const nameSeparator = /\s+/;

/** The confirmation's words, every date written in full from the dates worked out. */
export function writeServiceEndEmail(addressee: ServiceEndAddressee, dates: ServiceEndDates): ServiceEndEmail {
	const endsOn = dayInWords(dates.endsOn);
	return { subject: `Your Business Today: confirmation that your service ends on ${endsOn}`, paragraphs: paragraphsOf(addressee, dates) };
}

function paragraphsOf(addressee: ServiceEndAddressee, dates: ServiceEndDates): string[] {
	const firstName = addressee.contactName.trim().split(nameSeparator)[0];
	const deletionOn = dayInWords(dates.deletionOn);
	return [
		`Hi ${firstName},`,
		`This confirms that the Run service for ${addressee.organisationName} ends on ${dayInWords(dates.endsOn)}, as you asked on ${dayInWords(dates.noticeOn)}. You pay only for work and service up to that date, and no invoice will be raised after ${describeMonth(monthOfDay(dates.lastInvoiceOn))}.`,
		'Your data is yours, and we will never hold it back.',
		`Until ${dayInWords(dates.exportUntil)}, a manager of your organisation can export everything from the portal at any time, at no charge.`,
		`By ${dayInWords(dates.finalExportBy)} we will also send you a final full export: a database backup, a CSV file for each table, the database layout, and all your files in their original formats. Anything else due to you at the end is handed over as your agreement (Schedule 4) says.`,
		`${dates.deletionDaysAfterExport} days after we deliver the final export, we will delete your data from the live system and send you a certificate of deletion. Backup copies expire within a further 35 days. If you want us to keep it longer, tell us in writing before ${deletionOn}.`,
		"We keep only our record of the work (order forms, invoices, tasks and messages, and your people's work contact details) for six years, as our agreement and privacy statement say.",
		`Your people's portal accounts close on ${dayInWords(dates.accountsCloseOn)}.`,
		`If you want to come back before ${deletionOn}, reply to this email and we can restart with your data in place.`,
		`Many thanks,\nYour Business Today\n${consultingMailbox}`
	];
}
