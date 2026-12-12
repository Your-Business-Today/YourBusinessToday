import { isNetBalanced, netOf, type PayLine } from './payFigures';
import { payRefusals as refusals } from './payRefusals';
import type { StaffMember } from '../staffDetails';

const onlyOnce = 1;

function personOf(register: StaffMember[], line: PayLine): StaffMember | undefined {
	return register.find((member) => member.id === line.staffMemberId);
}

function lineRefusal(register: StaffMember[], lines: PayLine[], line: PayLine): string | null {
	const { staffMemberId } = line;
	const member = personOf(register, line);
	if (member === undefined) return refusals.notOnRegister(staffMemberId);
	const { fullName } = member;
	const timesGiven = lines.filter((candidate) => candidate.staffMemberId === staffMemberId).length;
	if (timesGiven > onlyOnce) return refusals.twice(fullName);
	if (isNetBalanced(line)) return null;
	const expectedNet = netOf(line);
	return refusals.netOff(fullName, expectedNet);
}

/** Why a filing cannot be kept: someone not on the register, a person given twice, or a net that does not add up; null when it can. */
export function filingRefusal(register: StaffMember[], lines: PayLine[]): string | null {
	for (const line of lines) {
		const refusal = lineRefusal(register, lines, line);
		if (refusal !== null) return refusal;
	}
	return null;
}
