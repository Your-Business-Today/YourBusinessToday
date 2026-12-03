import { consultingMailbox } from '$lib/data/emailToSendRules';

/** Whom an end-of-service email greets and which organisation's service it is about. */
export type ServiceEndAddressee = { contactName: string; organisationName: string };

const nameSeparator = /\s+/;

/** How long backup copies live after data is deleted from the live system. */
export const backupExpiryDays = 35;

/** The opening line: the contact's first name. */
export function greetingOf(addressee: ServiceEndAddressee): string {
	const firstName = addressee.contactName.trim().split(nameSeparator)[0];
	return `Hi ${firstName},`;
}

export const recordsWeKeep =
	"We keep only our record of the work (order forms, invoices, tasks and messages, and your people's work contact details) for six years, as our agreement and privacy statement say.";

export const signOff = `Many thanks,\nYour Business Today\n${consultingMailbox}`;
