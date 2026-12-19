import type { YbtCommand } from './ybtCommand';

export const consultingMailbox = 'consulting@yourbusiness.today';

/** The command that works a Gmail inbox the way the Jewel portals' triage queue is worked, with YBT keeping each decision: the consulting inbox, or a mailbox any organisation named. */
export const inboxCommand: YbtCommand = {
	name: 'ybt-inbox',
	title: 'YBT inbox: triage my inbox with Your Business Today',
	description:
		'Go through the new emails in an inbox one by one, the consulting inbox, a mailbox an organisation named or a company’s own YBT address: file each under its customer, supplier, client or lead, raise what it asks for, or set it aside, with every decision kept so no run decides an email twice.',
	text:
		`Triage my inbox with Your Business Today: the mailbox I name after the command, or ${consultingMailbox} when I name none. ` +
		'First run read_inbox_triage for the mailbox. ' +
		'A company address on mail.yourbusiness.today is kept by YBT: read its mail with list_company_inbox and read_company_email, as the triage reading says. ' +
		'Any other mailbox needs the Gmail connector on in Claude, signed in as that mailbox: if you have no Gmail tools, say so in one sentence and stop. ' +
		'Search Gmail as the triage reading says. Either way, skip every message id it lists. ' +
		'Take the emails one at a time, oldest first. ' +
		"When the triage reading says the mailbox is an organisation's, run find_organisation_records_for_email with its from, to and cc and file it with file_email_to_organisation_record under that organisation's customer, supplier or lead. " +
		'Then tag it with tag_filed_email to every document, Business Brain page or other record of that organisation it bears on, and keep each business document attached to it as that action says. ' +
		'Otherwise run find_records_for_email with its from, to and cc and file it under the client or lead it is about with file_email_to_client; when it answers one of our approach emails, record it with record_approach_reply, which queues the questions and a way to book for an interested firm. ' +
		'Raise what it sets off, a lead, a task, a support request or a to-do, with the action list_actions offers for it; or set it aside when it is spam, a newsletter, an automatic reply or a receipt. ' +
		'In Gmail, never for a YBT-kept address, put the labels YBT/<record name> and YBT/Triaged on it, and archive it out of the inbox only when nothing is left to do on it. ' +
		'Then record_triage_decision with its outcome; record several at once when you can. ' +
		'Ask me only about an email whose client or lead is not clear, one at a time. Never send or draft a reply during triage. ' +
		'End with one short summary: what was filed where, what was raised, and what needs me.'
};
