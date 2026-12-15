import { describe, expect, it } from 'vitest';
import { contactLineOf, emergencyContactsOf } from './emergencyContacts';
import { madeUpComplianceTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveCompliance';

const contacts = emergencyContactsOf(madeUpComplianceTables.FormSubmissions);

describe('the archived emergency contacts', () => {
	it('keeps each person once, A–Z, with their latest form', () => {
		expect(contacts.map(contactLineOf)).toEqual(['Jo Brook · Partner', 'Robin Field · Sister']);
	});

	it('says which came from the open form', () => {
		expect(contacts.map(({ personName, isFromTheirOwnLink }) => [personName, isFromTheirOwnLink])).toEqual([
			['Made-up Alex Brook', false],
			['Made-up Sam Field', true]
		]);
	});
});
