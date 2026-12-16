import type { LegalSection } from '$lib/data/legalDocument';
import type { PortalWithProviders } from './portalProviders';
import { portalProvidersLine } from './portalProvidersLine';

const aiSection: LegalSection = {
	heading: 'AI, in plain words',
	paragraphs: ['Your portal and yourbusiness.today send nothing to an AI model by themselves.'],
	listItems: [
		'Our people build and support your system with Claude. Claude reads what the work needs, with no more access than the person using it.',
		'Claude cannot send, pay or post anything without a person saying yes.',
		'When your own people connect their Claude to your portal, it works under their own sign-in and your own account with your AI provider.',
		'Your portal calls no AI model of its own and uses no AI credits: AI reaches it only through a person’s own Claude. What that AI provider does with a conversation is under that person’s own agreement with it, so we make no claim about it here.'
	]
};

function providersSection(portals: PortalWithProviders[]): LegalSection {
	return {
		heading: 'Who handles your data for us',
		paragraphs: [
			'These are the providers that handle your data, what each sees and where. The same list is Annex C of our data processing agreement.',
			'Each portal also names its own, read from the systems that portal connects to, since no two portals connect to the same ones.'
		],
		listItems: [
			'Microsoft Azure: hosting, database, file storage and backups for your portal, in Microsoft’s North Europe region (Ireland), with backups in a second region in the European Union.',
			'Supabase: the database, sign-in and file storage behind yourbusiness.today, in London.',
			'Vercel: runs yourbusiness.today, in London.',
			'Anthropic: the Claude sessions our people work with, in the United States.',
			'Resend: sends the emails your portal and yourbusiness.today send, in the United States.',
			...portals.map(portalProvidersLine)
		]
	};
}

export function trustAiAndProvidersSections(portals: PortalWithProviders[]): LegalSection[] {
	return [aiSection, providersSection(portals)];
}
