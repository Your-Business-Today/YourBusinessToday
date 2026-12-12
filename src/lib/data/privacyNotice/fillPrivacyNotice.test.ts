import { describe, expect, it } from 'vitest';
import { blankOrganisationDetails } from '$lib/data/organisationRules';
import { fillPrivacyNotice } from './fillPrivacyNotice';

const today = '2026-12-12';
const held = {
	...blankOrganisationDetails,
	name: 'Acme',
	legalName: 'Acme Scaffolding Ltd',
	companyNumber: '01234567',
	registeredIn: 'England and Wales',
	registeredOffice: '1 High Street, Leeds',
	dataContactName: 'Amy Jones',
	dataContactEmail: 'privacy@acme.example',
	dataContactPhone: '0113 000 0000'
};
const customers = { recordKind: 'customers' as const, isKept: true, retention: 'Six years after the last order', sharedWith: 'Our accountants' };

describe('the privacy notice, filled from what is held', () => {
	it('fills every section from the details and the kinds of record kept, and names nothing missing', () => {
		const { markdown, missing } = fillPrivacyNotice(held, [customers, { ...customers, recordKind: 'staff', isKept: false }], today);
		expect(missing).toEqual([]);
		expect(markdown).toContain('Acme Scaffolding Ltd, company number 01234567');
		expect(markdown).toContain('### Customers');
		expect(markdown).not.toContain('### Staff');
		expect(markdown).toContain('Six years after the last order');
		expect(markdown).toContain('Last updated 12 December 2026');
	});

	it('names each blank detail in the text where it would otherwise guess, and lists it', () => {
		const { markdown, missing } = fillPrivacyNotice({ ...held, dataContactEmail: '' }, [{ ...customers, retention: '' }], today);
		expect(markdown).toContain('**[Missing: Data protection email.');
		expect(missing.map((detail) => detail.label)).toEqual(['Data protection email', 'How long we keep customers records']);
	});

	it('names the kinds of record as missing when none is said to be kept', () => {
		const { missing } = fillPrivacyNotice(held, [], today);
		expect(missing.map((detail) => detail.label)).toEqual(['Which kinds of personal data record we keep']);
	});

	it('leaves the officer line out when the organisation has none, and shows it when it has', () => {
		expect(fillPrivacyNotice(held, [customers], today).markdown).not.toContain('Representative or DPO');
		expect(fillPrivacyNotice({ ...held, dataProtectionOfficer: 'Jo Bloggs, dpo@acme.example' }, [customers], today).markdown).toContain('Representative or DPO: Jo Bloggs');
	});
});
