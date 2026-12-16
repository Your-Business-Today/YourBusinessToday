import { describe, expect, it } from 'vitest';
import { portalProvidersRefusals, validatePortalProviders } from './portalProvidersRules';

const wellFormed = {
	projectId: '11111111-1111-4111-8111-111111111111',
	statement: 'Xero: invoices and contacts, in the United States.',
	evidenceAddress: '',
	lastCheckedOn: '2026-12-15',
	lapsesOn: '2027-03-15'
};

describe('validatePortalProviders', () => {
	it('takes well formed providers, with no evidence when none is given', () => {
		expect(validatePortalProviders(wellFormed)).toEqual({ ...wellFormed, evidenceAddress: null });
	});

	it('refuses each part that does not fit its column, rather than repairing it', () => {
		expect(validatePortalProviders({ ...wellFormed, projectId: 'jpfp' })).toBe(portalProvidersRefusals.portalMissing);
		expect(validatePortalProviders({ ...wellFormed, statement: ' ' })).toBe(portalProvidersRefusals.statementMissing);
		expect(validatePortalProviders({ ...wellFormed, statement: 'x'.repeat(1001) })).toBe(
			portalProvidersRefusals.statementTooLong
		);
		expect(validatePortalProviders({ ...wellFormed, lapsesOn: '2026-12-01' })).toBe(
			portalProvidersRefusals.lapsesBeforeChecked
		);
	});
});
