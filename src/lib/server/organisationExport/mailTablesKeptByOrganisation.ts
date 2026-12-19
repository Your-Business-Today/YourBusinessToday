/** The tables of an organisation's mail: the mailboxes its Claude triages, its own address, the mail and files that arrived there, what left from it, what its Claude decided in triage, and the emails filed against its records with their tags. */
export const mailTablesKeptByOrganisation = [
	'organisation_mailboxes',
	'organisation_mail_handles',
	'received_company_emails',
	'received_company_email_attachments',
	'company_mail_sendings',
	'email_triage_decisions',
	'filed_emails',
	'filed_email_tags'
];
