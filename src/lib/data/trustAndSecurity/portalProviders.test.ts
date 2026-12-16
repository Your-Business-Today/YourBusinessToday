import { describe, expect, it } from 'vitest';
import { portalsInForce, type PortalProviders, type PortalWithProviders } from './portalProviders';
import { trustAndSecurityPageFor } from './trustAndSecurityPage';

const today = '2026-12-16';

const recordedProviders: PortalProviders = {
	projectId: '11111111-1111-4111-8111-111111111111',
	statement: 'Xero: invoices and contacts, in the United States. Microsoft 365: the shared mailboxes, in the UK.',
	evidenceAddress: null,
	lastCheckedOn: '2026-12-15',
	lapsesOn: '2027-03-15'
};

const recordedPortal: PortalWithProviders = {
	projectId: recordedProviders.projectId,
	portalName: 'Made Up Fire Portal',
	providers: recordedProviders
};

const unrecordedPortal: PortalWithProviders = {
	projectId: '22222222-2222-4222-8222-222222222222',
	portalName: 'Made Up Property Portal',
	providers: null
};

function providersOnThePage(portals: PortalWithProviders[]): string[] {
	const page = trustAndSecurityPageFor(new Map(), portalsInForce(portals, today));
	const section = page.sections.find((candidate) => candidate.heading === 'Who handles your data for us');
	return section?.listItems ?? [];
}

describe('each portal’s own providers on the trust and security page', () => {
	it('names each portal with its own providers and the day they were last checked', () => {
		expect(providersOnThePage([recordedPortal])).toContain(
			'Made Up Fire Portal: Xero: invoices and contacts, in the United States. Microsoft 365: the shared mailboxes, in the UK. (last checked 15 Dec 2026)'
		);
	});

	it('shows a portal nobody has recorded as still to confirm, never as a fixed list', () => {
		const lines = providersOnThePage([unrecordedPortal]);
		expect(lines.some((line) => line.startsWith('Made Up Property Portal: [To confirm:'))).toBe(true);
	});

	it('takes a portal’s providers off the page once they have lapsed', () => {
		const lapsed = { ...recordedPortal, providers: { ...recordedProviders, lapsesOn: '2026-12-15' } };
		const lines = providersOnThePage([lapsed]);
		expect(lines.some((line) => line.includes('Xero: invoices'))).toBe(false);
		expect(lines.some((line) => line.startsWith('Made Up Fire Portal: [To confirm:'))).toBe(true);
	});
});
