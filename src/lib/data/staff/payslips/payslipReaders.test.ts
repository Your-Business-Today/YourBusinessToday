import { describe, expect, it } from 'vitest';
import { canReadPayslips } from './payslipReaders';
import { payslipTellingOf } from './payslipNotices';
import type { StaffMember } from '../staffDetails';
import type { PayLine } from '../pay/payFigures';

function member(id: string, accountId: string | null, leavingDate: string | null = null): StaffMember {
	return {
		id,
		organisationId: 'jewel',
		accountId,
		addedAt: '2026-12-01T09:00:00Z',
		savedAt: '2026-12-01T09:00:00Z',
		fullName: id,
		jobTitle: '',
		engagement: 'employee',
		startDate: '2026-01-05',
		leavingDate,
		lineManagerId: id === 'dana' ? 'nigel' : null,
		workingDaysPerWeek: 5,
		workingWeekdays: [1, 2, 3, 4, 5],
		hoursPerWeek: 37.5,
		emergencyContactName: '',
		emergencyContactRelationship: '',
		emergencyContactPhone: '',
		rightToWorkCheckedOn: null,
		rightToWorkExpiresOn: null
	};
}

const lineOf = (staffMemberId: string): PayLine => ({
	staffMemberId,
	gross: 100,
	paye: 0,
	employeeNi: 0,
	employeePension: 0,
	studentLoan: 0,
	otherDeductions: 0,
	net: 100,
	employerNi: 0,
	employerPension: 0
});

const nigel = member('nigel', 'nigel-login');
const dana = member('dana', 'dana-login');
const leaver = member('lee', 'lee-login', '2026-06-30');
const sam = member('sam', null);

describe('who reads a payslip', () => {
	it('lets the person and a sitting director read it', () => {
		expect(canReadPayslips({ accountId: 'dana-login', isDirector: false }, dana)).toBe(true);
		expect(canReadPayslips({ accountId: 'james-login', isDirector: true }, dana)).toBe(true);
	});

	it('keeps it from their line manager and everyone else', () => {
		expect(canReadPayslips({ accountId: 'nigel-login', isDirector: false }, dana)).toBe(false);
		expect(canReadPayslips({ accountId: 'sam-login', isDirector: false }, dana)).toBe(false);
	});

	it('lets a leaver with a login keep reading their own', () => {
		expect(canReadPayslips({ accountId: 'lee-login', isDirector: false }, leaver)).toBe(true);
	});
});

describe('who is told their payslip is ready', () => {
	const register = [nigel, dana, leaver, sam];
	const lines = [lineOf('nigel'), lineOf('dana'), lineOf('sam')];

	it('tells each person on the filing with a login, once, and names those without one', () => {
		const telling = payslipTellingOf(lines, register, new Set(['nigel']));
		expect(telling.toTell.map((person) => person.id)).toEqual(['dana']);
		expect(telling.withoutLogin.map((person) => person.id)).toEqual(['sam']);
	});
});
