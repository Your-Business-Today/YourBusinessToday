import { companyDetails } from '$lib/data/companyDetails';
import { complaintTimescales } from '$lib/data/complaintsHandling';
import type { LegalSection } from '$lib/data/legalDocument';

const { acknowledgedWithinWorkingDays, answeredWithinWorkingDays } = complaintTimescales;

export const complaintsSections: LegalSection[] = [
	{
		heading: 'How to complain',
		paragraphs: [
			`Write to us at ${companyDetails.consultingEmail}. Tell us who you are, which business or project it is about, what went wrong and what you would like us to do. Anyone dealing with us can complain: a client, someone at a client’s business, or anyone else.`
		],
		links: [
			{
				label: `Email ${companyDetails.consultingEmail}`,
				href: `mailto:${companyDetails.consultingEmail}`
			}
		]
	},
	{
		heading: 'What happens next',
		paragraphs: [`We look into every complaint, and we keep you told:`],
		listItems: [
			`We acknowledge your complaint within ${acknowledgedWithinWorkingDays} working days, and say who is looking into it.`,
			`We give you a written answer within ${answeredWithinWorkingDays} working days: what we found, and what we have done or will do to put it right.`,
			'If we need longer, we tell you before that time is up, saying why and when you will hear from us.'
		]
	},
	{
		heading: 'If you are still unhappy',
		paragraphs: [
			'Reply to our answer and say so. A director of the company who was not involved in the matter reviews your complaint afresh and writes to you with the outcome.'
		]
	},
	{
		heading: 'Complaints about your personal data',
		paragraphs: [
			'Complain to us first in the same way, so that we can put it right. You can also complain to the Information Commissioner’s Office at ico.org.uk at any time.'
		]
	}
];
