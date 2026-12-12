import { describe, expect, it } from 'vitest';
import { canReadStaffMember, readableStaff } from './staffReach';
import type { StaffMember } from './staffDetails';

function member(id: string, accountId: string | null, lineManagerId: string | null = null): StaffMember {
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
		leavingDate: null,
		lineManagerId,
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

const nigel = member('nigel', 'nigel-login');
const dana = member('dana', 'dana-login', 'nigel');
const sam = member('sam', null, 'dana');
const register = [nigel, dana, sam];

describe('who reads a staff record', () => {
	it('lets a sitting director read everyone', () => {
		expect(readableStaff({ accountId: 'james-login', isDirector: true }, register)).toEqual(register);
	});

	it('lets a person read themselves and the people they line manage, and nobody else', () => {
		expect(readableStaff({ accountId: 'dana-login', isDirector: false }, register).map((person) => person.id)).toEqual(['dana', 'sam']);
	});

	it('lets nobody in for being on the organisation or being YBT staff', () => {
		expect(canReadStaffMember({ accountId: 'ybt-staff-login', isDirector: false }, dana, register)).toBe(false);
	});
});
