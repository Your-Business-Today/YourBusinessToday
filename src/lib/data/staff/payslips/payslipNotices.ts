import type { PayLine } from '../pay/payFigures';
import type { StaffMember } from '../staffDetails';

/** Who to tell their payslip is ready, and who cannot be told for want of a login. */
export type PayslipTelling = { toTell: StaffMember[]; withoutLogin: StaffMember[] };

/** The people on a filing not told yet: those with a login are told, the rest named. */
export function payslipTellingOf(lines: PayLine[], register: StaffMember[], alreadyTold: Set<string>): PayslipTelling {
	const people = lines.flatMap((line) => register.filter((member) => member.id === line.staffMemberId));
	const untold = people.filter((member) => !alreadyTold.has(member.id));
	return {
		toTell: untold.filter((member) => member.accountId !== null),
		withoutLogin: untold.filter((member) => member.accountId === null)
	};
}
