/** The kinds of personal data record a notice can say the organisation keeps, as the record_kind column allows them. */
export const privacyRecordKinds = ['customers', 'staff', 'suppliers', 'job_applicants', 'website_enquiries', 'marketing_contacts'] as const;

export type PrivacyRecordKind = (typeof privacyRecordKinds)[number];

/** The longest each typed field may be, as its column allows. */
export const privacyRecordLimits = { longestRetention: 200, longestSharedWith: 300 } as const;

/** What a kind of record holds and the lawful basis it is held on, in the notice's fixed words. */
export type RecordKindWording = { label: string; whatWeHold: string; whyWeHoldIt: string };

export const recordKindWordings: Record<PrivacyRecordKind, RecordKindWording> = {
	customers: { label: 'Customers', whatWeHold: 'names, contact details, addresses, what was ordered and paid for, and what was said with them', whyWeHoldIt: 'to carry out our contract with them, and to keep the accounts the law requires' },
	staff: { label: 'Staff', whatWeHold: 'names, contact details, right-to-work checks, pay, tax and pension details, and employment records', whyWeHoldIt: 'to carry out the contract of employment and meet our duties as an employer' },
	suppliers: { label: 'Suppliers', whatWeHold: 'names and contact details of the people we deal with, and what was bought and paid for', whyWeHoldIt: 'to carry out our contract with them, and to keep the accounts the law requires' },
	job_applicants: { label: 'Job applicants', whatWeHold: 'names, contact details, CVs and what was said at interview', whyWeHoldIt: 'to decide on an application the applicant asked us to consider' },
	website_enquiries: { label: 'Website enquiries', whatWeHold: 'names, contact details and what was asked', whyWeHoldIt: 'in our legitimate interest in answering what we were asked' },
	marketing_contacts: { label: 'Marketing contacts', whatWeHold: 'names, contact details and the consent each gave', whyWeHoldIt: 'with the consent each gave, which can be withdrawn at any time' }
};

/** What an organisation says of one kind of record. */
export type PrivacyRecordKindEntry = { recordKind: PrivacyRecordKind; isKept: boolean; retention: string; sharedWith: string };

export function recordKindNotKept(recordKind: PrivacyRecordKind): PrivacyRecordKindEntry {
	return { recordKind, isKept: false, retention: '', sharedWith: '' };
}
