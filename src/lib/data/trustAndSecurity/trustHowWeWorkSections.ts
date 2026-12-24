import { companyDetails } from '$lib/data/companyDetails';
import type { LegalSection } from '$lib/data/legalDocument';
import { suppliersOutsideTheUk } from './suppliersOutsideTheUk';
import { trustFactKeys } from './trustFactKeys';
import { trustFactEvidenceLinks, trustFactLine, type FactsInForce } from './trustFactLine';

const icoRegisterAddress = 'https://ico.org.uk/ESDWebPages/Search';
const iasmeRegisterAddress = 'https://iasme.co.uk/cyber-essentials/certified-organisations/';

const howWeWorkSection: LegalSection = {
	heading: 'How we work',
	paragraphs: [
		'This page covers yourbusiness.today and every client portal we build and run. It says how your data is kept safe, so you do not have to ask.'
	],
	listItems: [
		'Nothing is paid without a named person’s yes. Messages a client has switched on send by themselves, and every one is logged.',
		'Every action is recorded under the name of the person who took it.',
		'Your data stays yours, and you can take all of it with you when you leave.',
		`We are ${companyDetails.legalName}, a UK company registered in ${companyDetails.registeredIn} under number ${companyDetails.registrationNumber}, with a named director. What you keep on yourbusiness.today is stored in London; where your portal’s data is kept is set out below. ${suppliersOutsideTheUk}`
	]
};

function proofSection(facts: FactsInForce): LegalSection {
	return {
		heading: 'Proof',
		paragraphs: ['Our certificate and our registration can each be checked on the public register that holds it.'],
		listItems: [
			`Cyber Essentials: ${trustFactLine(facts, trustFactKeys.cyberEssentials, 'certificate number and level, from the register')}`,
			`Information Commissioner’s Office: ${trustFactLine(facts, trustFactKeys.icoRegistration, `registration number ${companyDetails.icoRegistrationNumber}, checked on the ICO register`)}`,
			`Cyber insurance: ${trustFactLine(facts, trustFactKeys.cyberInsurance, 'whether the page may say we hold it, without the limit')}`
		],
		links: [
			...trustFactEvidenceLinks(facts),
			{
				label: 'Search the Cyber Essentials register',
				href: iasmeRegisterAddress
			},
			{ label: 'Search the ICO register', href: icoRegisterAddress }
		]
	};
}

const journeySection: LegalSection = {
	heading: 'One record’s journey',
	paragraphs: ['Take a photo an engineer takes on site, and follow it to your portal.'],
	listItems: [
		'On the phone: it is sent to your portal over an encrypted connection.',
		'In your portal: it is stored, encrypted, in storage that belongs to your portal alone. Only the people your business has given a role that reaches that job can see it.',
		'With us: YBT staff working on your portal can reach it, and every time they do it is under their own name.',
		'When you leave: it goes to you in the full export, then it is deleted.'
	]
};

export function trustHowWeWorkSections(facts: FactsInForce): LegalSection[] {
	return [howWeWorkSection, proofSection(facts), journeySection];
}
