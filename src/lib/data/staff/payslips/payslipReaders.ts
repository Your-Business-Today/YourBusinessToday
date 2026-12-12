import type { StaffReader } from '../staffReach';
import type { StaffMember } from '../staffDetails';

/**
 * Who reads a person's payslips: the person themselves, a leaver too while their login stays on the organisation,
 * or a sitting director. A line manager does not. The database asks the same through can_read_staff_payslip (0364).
 */
export function canReadPayslips(reader: StaffReader, member: StaffMember): boolean {
	return reader.isDirector || member.accountId === reader.accountId;
}
