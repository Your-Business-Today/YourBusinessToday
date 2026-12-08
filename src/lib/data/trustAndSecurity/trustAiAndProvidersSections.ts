import type { LegalSection } from '$lib/data/legalDocument';
import { openFact } from './openFact';
import { trustFactKeys } from './trustFactKeys';
import { trustFactLine, type FactsInForce } from './trustFactLine';

const aiSection: LegalSection = {
	heading: 'AI, in plain words',
	paragraphs: ['Your portal and yourbusiness.today send nothing to an AI model by themselves.'],
	listItems: [
		'Our people build and support your system with Claude. Claude reads what the work needs, with no more access than the person using it.',
		'Claude cannot send, pay or post anything without a person saying yes.',
		'When your own people connect their Claude to your portal, it works under their own sign-in and your own account with your AI provider.',
		`Training: our people work on your data only in Claude accounts with model training switched off. ${openFact('confirmed on every YBT Claude account, and when last checked')}`
	]
};

function providersSection(facts: FactsInForce): LegalSection {
	return {
		heading: 'Who handles your data for us',
		paragraphs: [
			'These are the providers that handle your data, what each sees and where. The same list is Annex C of our data processing agreement.'
		],
		listItems: [
			'Microsoft Azure: hosting, database, file storage and backups for your portal, in the UK or European regions your order form names.',
			'Supabase: the database, sign-in and file storage behind yourbusiness.today, in London.',
			'Vercel: runs yourbusiness.today, in London.',
			'Anthropic: the Claude sessions our people work with, in the United States.',
			'Resend: sends the emails your portal and yourbusiness.today send, in the United States.',
			trustFactLine(
				facts,
				trustFactKeys.otherProviders,
				'any other provider that touches portal data, such as Microsoft 365, Xero, Dwellant, OneTrace or GitHub'
			)
		]
	};
}

export function trustAiAndProvidersSections(facts: FactsInForce): LegalSection[] {
	return [aiSection, providersSection(facts)];
}
