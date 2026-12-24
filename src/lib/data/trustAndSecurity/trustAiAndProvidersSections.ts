import { portalRegions } from '$lib/data/legal/hostingStatement';
import type { LegalSection } from '$lib/data/legalDocument';
import type { PortalWithProviders } from './portalProviders';
import { portalProvidersLine } from './portalProvidersLine';

const aiSection: LegalSection = {
	heading: 'AI, in plain words',
	paragraphs: [
		'Your portal and yourbusiness.today send nothing to an AI model by themselves.',
		'Our phone receptionist is an AI voice agent run by Vapi. It hears the call, and we keep the summary and transcript.'
	],
	listItems: [
		'Our people build and support your system with Claude. Claude reads what the work needs, with no more access than the person using it.',
		'Claude pays nothing without a person saying yes. It sends or posts only what a person has agreed to, or what a job your business has switched on is there to do.',
		'When your own people connect their Claude to your portal, it works under their own sign-in and your own account with your AI provider.',
		'Where your business has asked for it, Claude also works through set jobs on a schedule, such as reading new emails, on a computer in your office and with only the tools that job needs.',
		'AI reaches your portal only through a Claude that is signed in to it. What that AI provider does with a conversation is under the agreement of whoever’s account it is, so we make no claim about it here.'
	]
};

function providersSection(portals: PortalWithProviders[]): LegalSection {
	return {
		heading: 'Who handles your data for us',
		paragraphs: [
			'These are the providers behind your portal, yourbusiness.today and our phone receptionist, what each does and where. Annex C of our data processing agreement is the contract’s own list.',
			'Each portal also names its own, read from the systems that portal connects to, since no two portals connect to the same ones.'
		],
		listItems: [
			`Microsoft Azure: hosting, database, file storage, backups and sign-in emails for your portal, in ${portalRegions}.`,
			'Supabase: the database, sign-in and file storage behind yourbusiness.today, in London.',
			'Vercel: runs yourbusiness.today, in London.',
			'Anthropic: the Claude sessions our people work with, in the United States.',
			'Resend: sends the emails yourbusiness.today sends, in the United States.',
			'Vapi: runs our phone receptionist, and hears and transcribes the calls it takes, in the United States.',
			'Twilio: carries those calls and sends the texts about them, in the United States.',
			'GitHub: holds the code we write, and checks and releases it, mainly in the United States.',
			'Google: signs in the people who choose to use their Google account, wherever Google runs its services, the United States included.',
			...portals.map(portalProvidersLine)
		]
	};
}

export function trustAiAndProvidersSections(portals: PortalWithProviders[]): LegalSection[] {
	return [aiSection, providersSection(portals)];
}
