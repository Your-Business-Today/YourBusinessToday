const emergencyFormSlug = 'emergency';
const keptTrue = 'true';

/** One person's latest emergency contact, as the portal showed it on a card. */
export type EmergencyContact = {
	key: string;
	personName: string;
	contactName: string;
	relationship: string;
	phone: string;
	email: string;
	address: string;
	givenAt: string;
	isFromTheirOwnLink: boolean;
};

/** Each person's latest emergency contact, the form sent from their own link before one sent from the open form, A–Z. */
export function emergencyContactsOf(submissions: Record<string, string>[]): EmergencyContact[] {
	const kept = submissions.filter(isKeptEmergencyForm).sort(inPreferredOrder);
	const latest = new Map<string, Record<string, string>>();
	for (const submission of kept) {
		const person = personKeyOf(submission);
		if (!latest.has(person)) latest.set(person, submission);
	}
	return [...latest.values()].map(contactOf).sort(byPersonName);
}

function byPersonName(one: EmergencyContact, other: EmergencyContact): number {
	return one.personName.localeCompare(other.personName, undefined, { sensitivity: 'base' });
}

function isKeptEmergencyForm(submission: Record<string, string>): boolean {
	return submission.FormSlug === emergencyFormSlug && (submission.DestroyedAt ?? '') === '';
}

function inPreferredOrder(one: Record<string, string>, other: Record<string, string>): number {
	const byLink = Number(other.IsVerifiedLink === keptTrue) - Number(one.IsVerifiedLink === keptTrue);
	if (byLink !== 0) return byLink;
	return (other.SubmittedAt ?? '').localeCompare(one.SubmittedAt ?? '');
}

function personKeyOf(submission: Record<string, string>): string {
	const folder = submission.FormFolderId ?? '';
	if (folder === '') return submission.FormSubmissionId ?? '';
	return folder;
}

function contactOf(submission: Record<string, string>): EmergencyContact {
	const answers = answersOf(submission.AnswersJson ?? '');
	return {
		key: submission.FormSubmissionId ?? '',
		personName: submission.SubmitterName ?? '',
		contactName: answers.ec_name ?? '',
		relationship: answers.relationship ?? '',
		phone: answers.ec_phone ?? '',
		email: answers.ec_email ?? '',
		address: answers.ec_address ?? '',
		givenAt: submission.SubmittedAt ?? '',
		isFromTheirOwnLink: submission.IsVerifiedLink === keptTrue
	};
}

function answersOf(answersJson: string): Record<string, string> {
	try {
		const parsed: unknown = JSON.parse(answersJson);
		if (typeof parsed !== 'object' || parsed === null) return {};
		return parsed as Record<string, string>;
	} catch {
		return {};
	}
}

/** The line under a card: who the contact is to them, "Robin Ash · Sister". */
export function contactLineOf(contact: EmergencyContact): string {
	return [contact.contactName, contact.relationship].filter((part) => part !== '').join(' · ');
}
