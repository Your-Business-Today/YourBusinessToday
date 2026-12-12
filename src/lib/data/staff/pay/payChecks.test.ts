import { describe, expect, it } from 'vitest';
import { filingRefusal } from './payChecks';
import { validatePayFiling } from './validatePayFiling';
import { payRefusals } from './payRefusals';
import type { StaffMember } from '../staffDetails';
import type { PayLine } from './payFigures';

const priyaId = '33333333-3333-4333-8333-333333333333';
const register = [{ id: priyaId, fullName: 'Priya Nair' } as StaffMember];

const line: PayLine = {
	staffMemberId: priyaId,
	gross: 3000,
	paye: 386.6,
	employeeNi: 153.84,
	employeePension: 120,
	studentLoan: 0,
	otherDeductions: 10.5,
	net: 2329.06,
	employerNi: 345.6,
	employerPension: 90
};

describe('filing pay figures', () => {
	it('keeps figures whose net is gross less the deductions', () => {
		expect(filingRefusal(register, [line])).toBeNull();
	});

	it('refuses a net that does not add up, naming the person and the net it should be', () => {
		expect(filingRefusal(register, [{ ...line, net: 2330 }])).toBe(payRefusals.netOff('Priya Nair', 2329.06));
	});

	it('refuses someone not on the register and a person given twice', () => {
		const stranger = { ...line, staffMemberId: '44444444-4444-4444-8444-444444444444' };
		expect(filingRefusal(register, [stranger])).toBe(payRefusals.notOnRegister(stranger.staffMemberId));
		expect(filingRefusal(register, [line, line])).toBe(payRefusals.twice('Priya Nair'));
	});

	it('refuses an amount in fractions of a penny or below nothing, and allows a tax refund', () => {
		expect(validatePayFiling({ lines: [{ ...line, gross: 3000.005 }] })).toBe(payRefusals.figure('gross'));
		expect(validatePayFiling({ lines: [{ ...line, employeeNi: -1 }] })).toBe(payRefusals.figure('employeeNi'));
		expect(validatePayFiling({ lines: [{ ...line, paye: -20, net: 2735.66 }] })).toEqual({ lines: [{ ...line, paye: -20, net: 2735.66 }], note: '' });
	});

	it('takes the figures as a form gives them, in words', () => {
		const typed = Object.fromEntries(Object.entries(line).map(([key, value]) => [key, String(value)]));
		expect(validatePayFiling({ lines: [typed], note: 'Correction' })).toEqual({ lines: [line], note: 'Correction' });
	});
});
