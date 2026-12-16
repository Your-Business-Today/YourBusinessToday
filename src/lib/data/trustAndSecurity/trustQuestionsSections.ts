import type { LegalSection } from '$lib/data/legalDocument';
import { trustAndSecurityPdfPath } from './trustAndSecurityPdfPath';

export const trustQuestionsSections: LegalSection[] = [
	{
		heading: 'Questions a careful director asks',
		paragraphs: [],
		listItems: [
			'Can another client see our data? No. Each portal runs in its own Azure subscription, and on yourbusiness.today every record is checked before it is read.',
			'Can YBT staff read our data? Only those working on your system, and every change they make is recorded under their name.',
			'Does AI learn from our data? Your portal sends nothing to an AI model by itself. Whether a conversation with Claude is used for training is under each person’s own agreement with their AI provider.',
			'Can we take everything with us? Yes. You get a full export when you leave, then we delete it.',
			'Is it kept in the UK? yourbusiness.today is, in London. Your portal is in Microsoft’s North Europe region, in Ireland, with backups in a second region in the European Union.'
		]
	},
	{
		heading: 'For security questionnaires',
		paragraphs: ['A one-page PDF of this page as it stands today, to attach to a questionnaire.'],
		links: [{ label: 'Download the one-page PDF', href: trustAndSecurityPdfPath }]
	}
];
