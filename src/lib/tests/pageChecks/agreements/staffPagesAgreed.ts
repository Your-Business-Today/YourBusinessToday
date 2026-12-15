import { staffRecordAgreement } from './staffRecord';
import { teamCalendarAgreement } from './teamCalendar';
import { staffPayAgreement, staffPayPeriodAgreement } from './staffPayPages';
import { staffPayslipAgreement, staffPayslipsAgreement } from './staffPayslipPages';
import { staffRegisterAgreement } from './staffRegister';
import type { PageAgreement } from './pageAgreement';

/** The pages of the staff register, the team calendar and pay, in the order a person meets them. */
export const staffAgreements: PageAgreement[] = [
	staffRegisterAgreement,
	staffRecordAgreement,
	teamCalendarAgreement,
	staffPayAgreement,
	staffPayPeriodAgreement,
	staffPayslipsAgreement,
	staffPayslipAgreement
];
