import { companyDetails } from '$lib/data/companyDetails';
import type { LegalSection } from '$lib/data/legalDocument';

const approvedAddress = '8 Eastleigh Close, Sutton, SM2 6QY';

/** Who the first terms are between, with the lead's company named. */
export function firstTermsParties(leadCompanyName: string): string {
	const ourselves = `${companyDetails.legalName} (company ${companyDetails.registrationNumber}, ${approvedAddress})`;
	return `Between ${ourselves} ("YBT", "we") and ${leadCompanyName} ("you").`;
}

/** The line that says who accepted, once someone has. */
export function firstTermsAcceptedBy(acceptance: { name: string; role: string; acceptedOn: string }): string {
	return `Accepted on YBT's link by ${acceptance.name}, ${acceptance.role} on ${acceptance.acceptedOn}.`;
}

/** The first terms of version 1.2 of 19 December 2026, numbered in this order: version 1.1 with what was kept before acceptance deleted on a No in point 6. */
export const firstTermsSections: LegalSection[] = [
	{
		heading: 'What this is for',
		paragraphs: [
			'Before you decide whether to work with us, we read how your business runs to build your Business Brain, your workflow map and a roadmap with its savings, which you see in your YBT login. We use what we read for that and nothing else.'
		]
	},
	{
		heading: 'What we read',
		paragraphs: [
			'Only what you give us: read-only access through your own Claude and the connectors you choose (such as Xero or Microsoft 365), or an export you send us. We never write to, change, send from or delete anything in your systems. You can disconnect at any time.',
			'Before you accept these terms we keep only what is public about your business, such as your website and your Companies House record, and what you tell us yourself, which we mark as told to us and not verified. We read nothing of your systems, and keep no file you send, until you accept.'
		]
	},
	{
		heading: 'What we keep',
		paragraphs: [
			'How your business runs: its roles, the kinds of record it keeps, its steps and its figures. Your brain names roles and kinds of record, not your customers or staff. Where personal data passes through what we read, we handle it as below.'
		]
	},
	{
		heading: 'Personal data',
		paragraphs: [
			'You are the controller and we are your processor. We process personal data only to do point 1 and only on your instructions. We keep it confidential, hold it in the United Kingdom or the European Economic Area, protect it with the security measures in Annex B of our Data Processing Agreement, use only the service providers in its Annex C, tell you without undue delay of any breach, help you answer any request from a person about their data, and give you what you need to check we kept to this. Our people work with AI only in accounts where model training is switched off.'
		]
	},
	{
		heading: 'Confidential both ways',
		paragraphs: [
			'What you share, and what we show you (your roadmap, savings and prices), is confidential. Clauses 2, 3 and 6 of our mutual NDA apply as if written here.'
		]
	},
	{
		heading: 'If you do not go ahead',
		paragraphs: [
			'Choose No in your login, or end these terms by telling us. Then we delete everything we read and built from it, and what we kept about you before you accepted, within 30 days and send you a certificate of deletion. If you have not chosen within 60 days of seeing your roadmap, we treat it as a No. Copies in routine backups go when they expire, and these terms cover them until then.'
		]
	},
	{
		heading: 'If you go ahead',
		paragraphs: [
			'These terms are replaced by your contract pack (our Master Services Agreement and its Data Processing Agreement) when you sign it, and what we hold carries across under those.'
		]
	},
	{
		heading: 'No charge, no commitment',
		paragraphs: ['Nothing here costs you anything or commits either of us to more.']
	},
	{
		heading: 'Law',
		paragraphs: ['These terms are governed by the law of England and Wales.']
	}
];
