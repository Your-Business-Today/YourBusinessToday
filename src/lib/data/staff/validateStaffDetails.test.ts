import { describe, expect, it } from 'vitest';
import { validateStaffDetails } from './validateStaffDetails';
import { staffDetailRefusals } from './staffRefusals';

const given = {
	fullName: 'Dana Example',
	jobTitle: 'Site manager',
	engagement: 'employee',
	startDate: '2026-01-05',
	leavingDate: '',
	lineManagerId: '',
	workingDaysPerWeek: '4.5',
	hoursPerWeek: '33.75'
};

describe('validateStaffDetails', () => {
	it('keeps a record that fits its columns, with blanks as none', () => {
		const details = validateStaffDetails({ ...given, hoursPerWeek: '33.7' });
		expect(details).toMatchObject({
			fullName: 'Dana Example',
			workingDaysPerWeek: 4.5,
			hoursPerWeek: 33.7,
			leavingDate: null
		});
	});

	it('refuses hours the column cannot hold rather than rounding them', () => {
		expect(validateStaffDetails(given)).toBe(staffDetailRefusals.hoursPerWeek);
	});

	it('refuses an engagement that is not one of its choices', () => {
		expect(
			validateStaffDetails({
				...given,
				hoursPerWeek: 30,
				engagement: 'freelancer'
			})
		).toBe(staffDetailRefusals.engagement);
	});

	it('refuses a leaving date before the start date', () => {
		const leaver = { ...given, hoursPerWeek: 30, leavingDate: '2025-12-31' };
		expect(validateStaffDetails(leaver)).toBe(staffDetailRefusals.leavingBeforeStart);
	});
});
