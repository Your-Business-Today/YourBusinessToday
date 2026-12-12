import { emergencyContactInWords, engagementInWords, noLineManager, rightToWorkInWords, serviceInWords, workingPatternInWords } from './staffWords';
import type { StaffMember } from '$lib/data/staff/staffDetails';

type Fact = { label: string };

/** What the record says, as the facts under the person's name in the page's header. */
export function staffRecordFacts(member: StaffMember, register: StaffMember[]): Fact[] {
	const manager = register.find((candidate) => candidate.id === member.lineManagerId);
	const managerName = manager === undefined ? noLineManager : manager.fullName;
	return [
		{
			label: member.jobTitle === '' ? engagementInWords(member) : `${member.jobTitle}, ${engagementInWords(member)}`
		},
		{ label: serviceInWords(member) },
		{ label: workingPatternInWords(member) },
		{ label: `Line manager: ${managerName}` },
		{ label: `Emergency contact: ${emergencyContactInWords(member)}` },
		{ label: `Right to work: ${rightToWorkInWords(member)}` }
	];
}
