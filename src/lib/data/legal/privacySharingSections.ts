import { companyDetails } from '$lib/data/companyDetails';
import type { LegalSection } from '$lib/data/legalDocument';

export const privacySharingSections: LegalSection[] = [
	{
		heading: 'Who processes it for us',
		paragraphs: ['A small number of providers process data on our behalf:'],
		listItems: [
			'Supabase — the database, the sign-in, and the storage where attachments and documents live.',
			'Vercel — hosting of the application.',
			'Microsoft Azure — hosting, database, file storage and backups for the client portals we run, where the client’s order has us hold the subscription.',
			'Anthropic — the Claude assistant our staff work with, as described above.',
			'Stripe — taking card payments for our invoices. Stripe holds your card details itself, to the payment card industry’s security standard (PCI DSS), and shares with us only what a payment was for, its amount and its date.',
			'beehiiv — which sent YBT Weekly until December 2026 and still holds the addresses of readers who signed up before then.',
			'Google — our own email, through Google Workspace, so the emails you send us and we send you are held there.',
			'Resend — sending the service’s emails, such as invitations, enquiry notifications, the tax deadlines email the calculator sends when you ask for it, and YBT Weekly to the people who signed up for it.'
		]
	},
	{
		heading: 'International transfers',
		paragraphs: [
			'Some of those providers process data outside the United Kingdom, principally in the United States. Where they do, the transfer is covered by the United Kingdom’s adequacy regulations or by the International Data Transfer Agreement or Addendum approved by the Information Commissioner, together with the provider’s own commitment to the same standard of protection.'
		]
	},
	{
		heading: 'Who else can see it',
		paragraphs: [
			'Inside your business, the contacts you have named see the projects and requests we run for you. Inside ours, our staff see the client register, and a member of staff sees a project only if they own it or have been put on its team. Nobody outside those two groups sees your work, and we disclose information beyond them only where the law requires it.'
		]
	},
	{
		heading: 'If your business named you as a contact',
		paragraphs: [
			'You may be reading this because somebody else brought you here: your business named you as a contact so that you could use the portal. This part is for you.',
			'We hold your name, email address, phone number and role as your business gave them to us, along with the requests you raise, the messages you write and the files you attach. The other contacts at your business and the staff working on your projects can see them. Where a member of our staff asks their Claude assistant about a thread, it reads that thread as described above.',
			`You have the same rights as anybody else named in this statement. If you would rather not be a contact, tell your business and they can remove you — or write to ${companyDetails.consultingEmail} and we will.`
		]
	}
];
