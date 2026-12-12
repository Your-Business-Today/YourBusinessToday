import type { StaffMember } from './staffDetails';

/** Someone reading the register: their login, and whether they sit as a director of its organisation. */
export type StaffReader = { accountId: string; isDirector: boolean };

/**
 * The one read rule of a staff record: the person themselves, a sitting director, or their line manager.
 * Being YBT staff lets nobody in. The database asks the same through can_read_staff_member (0354).
 */
export function canReadStaffMember(reader: StaffReader, member: StaffMember, register: StaffMember[]): boolean {
	if (reader.isDirector) return true;
	if (member.accountId === reader.accountId) return true;
	return isLineManagerOf(reader, member, register);
}

/** The people on the register the reader may read, in the register's order. */
export function readableStaff(reader: StaffReader, register: StaffMember[]): StaffMember[] {
	return register.filter((member) => canReadStaffMember(reader, member, register));
}

/** Whether the reader is the line manager of the person. */
export function isLineManagerOf(reader: StaffReader, member: StaffMember, register: StaffMember[]): boolean {
	if (member.lineManagerId === null) return false;
	const manager = register.find((candidate) => candidate.id === member.lineManagerId);
	return manager !== undefined && manager.accountId === reader.accountId;
}
