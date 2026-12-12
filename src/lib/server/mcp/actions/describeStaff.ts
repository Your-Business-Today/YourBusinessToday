import { formatUkDateTime } from '$lib/data/britishDate';
import {
	emergencyContactInWords,
	engagementInWords,
	noStaffMessage,
	rightToWorkInWords,
	serviceInWords,
	workingPatternInWords
} from '$lib/components/staff/staffWords';
import { staffDocumentKindLabels } from '$lib/data/staff/staffRules';
import type { StaffDetails, StaffMember, StaffRecordVersion } from '$lib/data/staff/staffDetails';
import type { StaffDocument } from '$lib/data/staff/staffDocument';

const readRule = 'A record is read only by its person, their line manager and the sitting directors.';

/** The people on the register the caller may read, one line each with the id the other actions take. */
export function describeStaffList(organisationName: string, people: StaffMember[]): string {
	const heading = `${organisationName}'s staff register, as you may read it. ${readRule}`;
	if (people.length === 0) return `${heading}\n${noStaffMessage}`;
	const lines = people.map((person) => `- ${person.fullName}, ${personLine(person)} (id: ${person.id})`);
	return [heading, ...lines].join('\n');
}

function personLine(details: StaffDetails): string {
	const role = details.jobTitle === '' ? engagementInWords(details) : `${details.jobTitle}, ${engagementInWords(details)}`;
	return `${role}. ${serviceInWords(details)}`;
}

/** One person's record in full: as it stands, its documents and every change made to it. */
export function describeStaffRecord(member: StaffMember, documents: StaffDocument[], history: StaffRecordVersion[]): string {
	const lines = [
		`${member.fullName} (id: ${member.id}). ${personLine(member)}.`,
		`Login: ${member.accountId ?? 'none'}. Line manager: ${member.lineManagerId ?? 'nobody'}.`,
		`Works ${workingPatternInWords(member)}.`,
		`Emergency contact: ${emergencyContactInWords(member)}.`,
		`Right to work: ${rightToWorkInWords(member)}.`,
		'Documents:',
		...documentLines(documents),
		'Changes, newest first:',
		...history.map((version) => `- ${formatUkDateTime(version.savedAt)}, by ${version.savedByName}: ${personLine(version)}`)
	];
	return lines.join('\n');
}

function documentLines(documents: StaffDocument[]): string[] {
	if (documents.length === 0) return ['- none'];
	return documents.map((document) => `- ${staffDocumentKindLabels[document.kind]}: ${document.title}, ${document.filename} (id: ${document.id})`);
}
