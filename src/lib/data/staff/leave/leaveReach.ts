import { isLineManagerOf, type StaffReader } from '../staffReach';
import type { StaffMember } from '../staffDetails';

/** Who approves, refuses or cancels a person's holiday: their line manager, or a sitting director. */
export function canDecideLeave(reader: StaffReader, member: StaffMember, register: StaffMember[]): boolean {
	return reader.isDirector || isLineManagerOf(reader, member, register);
}

/** Who asks for a person's holiday: the person themselves, or a sitting director on their behalf. */
export function canAskForLeave(reader: StaffReader, member: StaffMember): boolean {
	return reader.isDirector || member.accountId === reader.accountId;
}
