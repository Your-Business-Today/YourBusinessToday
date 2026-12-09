import { companyDetails } from '$lib/data/companyDetails';
import { kindsOfNetworkData } from '$lib/data/networkPrivacy';
import type { LegalSection } from '$lib/data/legalDocument';

export const privacyCollectionSections: LegalSection[] = [
	{
		heading: 'Who we are',
		paragraphs: [
			`${companyDetails.legalName}, a company registered in England and Wales under number ${companyDetails.registrationNumber} with its registered office at ${companyDetails.registeredAddress}, is the data controller for the personal information described in this statement, except the information we process for a business that is our client, which is set out under ‘What we process for your business’ below. For anything in this statement, write to ${companyDetails.consultingEmail}.`,
			'The promise, stated once here and meant everywhere: what we learn about your business is used to do your work and nothing else. It is never sold, never pooled with another client’s, and it leaves with you when you go. We never use your data to train an AI model.'
		]
	},
	{
		heading: 'What we hold',
		paragraphs: ['We hold these kinds of information:'],
		listItems: [
			'Account details — the email address we invited, a display name, and the password you set.',
			'Client register records — the businesses we work with or hope to, the people named as contacts, their role and contact details, and the history of our dealings with them.',
			kindsOfNetworkData,
			'Enquiries — the name, email address, company, website and message sent through the contact page, which becomes a lead in that register.',
			'The record of our work for your business — the projects, goals and tasks we run for it, the requests your people raise and the messages on each thread.',
			'YBT Weekly — when you sign up for the newsletter, we keep your email address, when and where you signed up and the words you agreed to, and which issues we sent you. You can leave with the link at the foot of every issue, and we keep the date you left so we never write again.',
			'Tax deadline emails — when you ask the tax calculator to email you the deadlines, we receive your email address and the tax year, and your take-home and tax figures only if you tick to include them. We use them once, because you asked, to send that one email, and we do not store them anywhere.',
			'Activity records — notifications, the API tokens and authorisations you grant, and a log of what changed and who changed it.',
			'Payments — when you pay one of our invoices from the Billing section of the portal, you pay on Stripe’s payment page. Your card details go to Stripe and never reach us: Stripe tells us which invoice was paid, how much and when, and we record that payment in our books.',
			'Technical records — server logs carrying an IP address and browser details, kept briefly for security.'
		]
	},
	{
		heading: 'Why we use it, and the lawful basis',
		paragraphs: [
			'We use it to do the work you have engaged us for and to run the portal around it: signing you in, carrying your requests, keeping the record of a project, and sending the service emails a piece of work needs. The lawful basis for that is performing our contract with you or with your business.',
			'We rely on our legitimate interests to keep the service secure, to reply to enquiries and maintain the client register, and to correspond as any business relationship requires. We rely on legal obligation to keep the records that tax and accounting law demands. Where we need consent for anything else we will ask at the time, and you can withdraw it.',
			'We do not advertise to you, we do not profile you, and we do not sell your information to anybody.'
		]
	},
	{
		heading: 'AI processing',
		paragraphs: [
			'The portal sends nothing to an AI model itself. Our staff work with their own Claude assistant, which reaches the portal through our connector with exactly the access of the member of staff using it: when they ask it to research a business, draft a message or work a request, it reads the records that work needs and Anthropic processes them to produce the answer.',
			'The portal does not make a decision about a person that has a legal or similarly significant effect on them without a person checking it.'
		]
	}
];
