import { canReadStaffMember, isLineManagerOf, type StaffReader } from '../staffReach';
import type { StaffMember } from '../staffDetails';

/** Who records a person's absence: the person themselves, their line manager, or a sitting director. */
export function canRecordAbsence(reader: StaffReader, member: StaffMember, register: StaffMember[]): boolean {
	return canReadStaffMember(reader, member, register);
}

/** Who takes an absence off the record, with the reason: their line manager, or a sitting director. */
export function canRemoveAbsence(reader: StaffReader, member: StaffMember, register: StaffMember[]): boolean {
	return reader.isDirector || isLineManagerOf(reader, member, register);
}
