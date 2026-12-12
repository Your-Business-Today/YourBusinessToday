import { madeUpStaffRecordId, staffRegisterHolding } from './madeUpStaffRegister';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { madeUpOrganisationId } from './madeUpStaffMember';

export const madeUpPayPeriodId = '55555555-5555-4555-8555-555555555555';
const versionId = '55555555-5555-4555-8555-666666666666';

const period = {
	id: madeUpPayPeriodId,
	organisation_id: madeUpOrganisationId,
	first_day: '2026-11-01',
	last_day: '2026-11-30',
	pay_day: '2026-11-27'
};

const filing = { id: versionId, pay_period_id: madeUpPayPeriodId, version_number: 1, note: '', filed_at: '2026-11-25T09:00:00Z' };

const priyasPay = {
	version_id: versionId,
	staff_member_id: madeUpStaffRecordId,
	gross: 3000,
	paye: 386.6,
	employee_ni: 153.84,
	employer_ni: 345.6,
	employee_pension: 120,
	employer_pension: 90,
	student_loan: 0,
	other_deductions: 10.5,
	net: 2329.06
};

/** The made-up organisation's register, with November's pay period open: its figures filed and waiting for approval, or none yet. */
export function staffPayHolding(isFiled: boolean): MadeUpData {
	const tables = {
		staff_pay_periods: isFiled ? [period] : [],
		staff_pay_figure_versions: isFiled ? [filing] : [],
		staff_pay_lines: isFiled ? [priyasPay] : [],
		staff_pay_approvals: [],
		staff_pay_reports: []
	};
	return madeUpTogether(staffRegisterHolding(true), { tables });
}
