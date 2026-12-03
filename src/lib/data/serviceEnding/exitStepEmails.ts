import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { dayInWords } from './dayInWords';
import type { ExitStepKind } from './exitSteps';
import type { ServiceEndEmail } from './serviceEndConfirmation';
import type { ServiceEndDates } from './serviceEndDates';
import { backupExpiryDays, greetingOf, recordsWeKeep, signOff, type ServiceEndAddressee } from './serviceEndEmailParts';

/** What a step's email is written from: who it greets, the dates the client was sent, the day and what the person recorded. */
export type ExitStepLetter = { addressee: ServiceEndAddressee; dates: ServiceEndDates; doneOn: string; detail: string };

const writers: Record<ExitStepKind, ((letter: ExitStepLetter) => ServiceEndEmail) | null> = {
	export_reminder: writeExportReminder,
	final_export: writeFinalExportDelivered,
	data_deleted: writeDeletionCertificate,
	accounts_closed: null
};

/** The email the step sends the client, or null for a step that sends none. */
export function writeExitStepEmail(kind: ExitStepKind, letter: ExitStepLetter): ServiceEndEmail | null {
	const writer = writers[kind];
	if (writer === null) return null;
	return writer(letter);
}

function writeExportReminder({ addressee, dates }: ExitStepLetter): ServiceEndEmail {
	const exportUntil = dayInWords(dates.exportUntil);
	return {
		subject: `Your Business Today: your self-service export closes on ${exportUntil}`,
		paragraphs: [
			greetingOf(addressee),
			`This is a reminder that the self-service export for ${addressee.organisationName} closes on ${exportUntil}. Until then a manager of your organisation can export everything from the portal at any time, at no charge.`,
			`Your people's portal accounts close on ${dayInWords(dates.accountsCloseOn)}.`,
			`By ${dayInWords(dates.finalExportBy)} we will also send you a final full export, as we confirmed when your service ended.`,
			signOff
		]
	};
}

function writeFinalExportDelivered({ addressee, dates, detail }: ExitStepLetter): ServiceEndEmail {
	const deletionOn = dayInWords(dates.deletionOn);
	return {
		subject: `Your Business Today: your final export for ${addressee.organisationName}`,
		paragraphs: [
			greetingOf(addressee),
			`Your final full export for ${addressee.organisationName} is ready: a database backup, a CSV file for each table, the database layout, and all your files in their original formats.`,
			`Where to find it: ${detail.trim()}`,
			`On ${deletionOn} we will delete your data from the live system and send you a certificate of deletion. If you want us to keep it longer, tell us in writing before ${deletionOn}.`,
			signOff
		]
	};
}

function writeDeletionCertificate({ addressee, doneOn, detail }: ExitStepLetter): ServiceEndEmail {
	return {
		subject: `Your Business Today: certificate of deletion for ${addressee.organisationName}`,
		paragraphs: [
			greetingOf(addressee),
			`This certifies that on ${dayInWords(doneOn)} Your Business Today deleted the data of ${addressee.organisationName} from the live system, as Schedule 4 of your agreement says.`,
			`What was deleted: ${detail.trim()}`,
			`Backup copies expire by ${dayInWords(isoDateDaysFrom(doneOn, backupExpiryDays))}.`,
			recordsWeKeep,
			signOff
		]
	};
}
