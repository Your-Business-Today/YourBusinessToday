import { dataProtectionDetails } from '$lib/data/organisationDataProtectionDetails';
import { heldOrMissing, missingDetailPlaces, type MissingDetail } from './missingDetail';
import { recordKindWordings, type PrivacyRecordKindEntry } from './privacyRecordKinds';
import type { OrganisationDetails } from '$lib/data/organisationRules';

const onDetails = (label: string): MissingDetail => ({ label, place: missingDetailPlaces.details });
const onRecordKinds = (label: string): MissingDetail => ({ label, place: missingDetailPlaces.recordKinds });
const noRecordKindsChosen = onRecordKinds('Which kinds of personal data record we keep');
const officerLabel = dataProtectionDetails.fields.find((field) => field.key === 'dataProtectionOfficer')?.label;

export function whoWeAre(details: OrganisationDetails, misses: MissingDetail[]): string[] {
	const held = (value: string, label: string) => heldOrMissing(value, onDetails(label), misses);
	return [
		'## Who we are',
		`${held(details.legalName, 'Legal name')}, company number ${held(details.companyNumber, 'Company number')}, registered in ${held(details.registeredIn, 'Registered in')}. Registered office: ${held(details.registeredOffice, 'Registered office')}.`,
		'We are the controller of the personal data this notice describes.'
	];
}

export function contactAboutYourData(details: OrganisationDetails, misses: MissingDetail[]): string[] {
	const held = (value: string, label: string) => heldOrMissing(value, onDetails(label), misses);
	const officerName = details.dataProtectionOfficer.trim();
	const hasOfficer = officerName !== '';
	const officer = hasOfficer ? [`- ${officerLabel}: ${officerName}`] : [];
	return [
		'## How to contact us about your data',
		`- ${held(details.dataContactName, 'Data protection contact')}`,
		`- Email: ${held(details.dataContactEmail, 'Data protection email')}`,
		`- Phone: ${held(details.dataContactPhone, 'Data protection phone')}`,
		...officer
	];
}

export function whatWeHold(kept: PrivacyRecordKindEntry[], misses: MissingDetail[]): string[] {
	const heading = '## What we hold, why, how long and who sees it';
	const keepsNoRecords = kept.length === 0;
	if (keepsNoRecords) return [heading, heldOrMissing('', noRecordKindsChosen, misses)];
	return [heading, ...kept.flatMap((entry) => recordKindLines(entry, misses))];
}

function recordKindLines(entry: PrivacyRecordKindEntry, misses: MissingDetail[]): string[] {
	const wording = recordKindWordings[entry.recordKind];
	const retention = heldOrMissing(entry.retention, onRecordKinds(`How long we keep ${wording.label.toLowerCase()} records`), misses);
	const sharedWith = heldOrMissing(entry.sharedWith, onRecordKinds(`Whom we share ${wording.label.toLowerCase()} records with`), misses);
	return [`### ${wording.label}`, `- What we hold: ${wording.whatWeHold}.`, `- Why: ${wording.whyWeHoldIt}.`, `- How long we keep it: ${retention}`, `- Who we share it with: ${sharedWith}`];
}

export const yourRights = [
	'## Your rights',
	'You can ask for a copy of the personal data we hold about you, and ask us to correct it, delete it, restrict how we use it, or move it to someone else. You can object to how we use it, and withdraw any consent you gave. Ask us using the contact details above; we answer within one month.',
	'## Complaints',
	"If you are unhappy with how we use your data, tell us first. You can also complain to the Information Commissioner's Office: https://ico.org.uk/make-a-complaint/ or 0303 123 1113."
];
