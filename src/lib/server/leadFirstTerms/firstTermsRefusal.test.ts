import { describe, expect, it } from 'vitest';
import { currentFirstTermsVersion } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { refusalForCompany, type HeldCompany } from './firstTermsRefusal';
import type { FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';

const lead: HeldCompany = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Joinery Ltd', stage: 'lead' };
const signedClient: HeldCompany = { ...lead, stage: 'client' };
const olderVersion = '0.9';

function linkOf(termsVersion: string, isAccepted: boolean): FirstTermsLink {
	const acceptance = isAccepted ? { acceptedName: 'Sam Reed', acceptedRole: 'Director', acceptedAt: '2026-12-05T10:00:00Z' } : null;
	return { id: 'link', clientId: lead.id, termsVersion, token: 'token', madeAt: '2026-12-05T09:00:00Z', acceptance };
}

describe('refusalForCompany', () => {
	it('refuses a lead that has not accepted, naming the company, the version and the way to make the link', () => {
		const refusal = refusalForCompany(lead, [linkOf(currentFirstTermsVersion, false)]);
		expect(refusal).toContain('Acme Joinery Ltd has not accepted');
		expect(refusal).toContain(`version ${currentFirstTermsVersion}`);
		expect(refusal).toContain('make_lead_first_terms_link');
		expect(refusal).toContain(`/leads/${lead.id}`);
	});

	it('refuses a lead with no link at all', () => {
		expect(refusalForCompany(lead, [])).not.toBeNull();
	});

	it('refuses a lead that accepted only an older version, and says so', () => {
		const refusal = refusalForCompany(lead, [linkOf(olderVersion, true)]);
		expect(refusal).toContain(`It accepted version ${olderVersion}`);
	});

	it('lets through a lead that accepted the version in force', () => {
		expect(refusalForCompany(lead, [linkOf(olderVersion, true), linkOf(currentFirstTermsVersion, true)])).toBeNull();
	});

	it('does not hold back a prospect that accepted, nor a signed client that never did', () => {
		expect(refusalForCompany({ ...lead, stage: 'prospect' }, [linkOf(currentFirstTermsVersion, true)])).toBeNull();
		expect(refusalForCompany(signedClient, [])).toBeNull();
		expect(refusalForCompany({ ...lead, stage: 'dormant' }, [])).toBeNull();
	});

	it('does not hold back an organisation linked to no company', () => {
		expect(refusalForCompany(null, [])).toBeNull();
	});

	it('holds nobody back before the migration that keeps the links has run', () => {
		expect(refusalForCompany(lead, null)).toBeNull();
	});
});
