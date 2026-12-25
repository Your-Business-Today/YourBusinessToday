import { describe, expect, it } from 'vitest';
import { extractText, getDocumentProxy } from 'unpdf';
import type { PortalWithProviders } from '$lib/data/trustAndSecurity/portalProviders';
import { trustAndSecurityPageFor } from '$lib/data/trustAndSecurity/trustAndSecurityPage';
import { drawTrustAndSecurityPdf, questionnaireSectionHeading } from './drawTrustAndSecurityPdf';

const longestProviders = 'Xero: invoices, bills and contacts, in the United States. '.repeat(17).trim();

function portalNumbered(number: number): PortalWithProviders {
	const projectId = `0000000${number}-0000-4000-8000-000000000000`;
	const providers = { projectId, statement: longestProviders, evidenceAddress: null, lastCheckedOn: '2026-12-15', lapsesOn: null };
	return { projectId, portalName: `Made Up Portal ${number}`, providers };
}

async function readPdf(portals: PortalWithProviders[]) {
	const bytes = await drawTrustAndSecurityPdf(trustAndSecurityPageFor(new Map(), portals), '16 Dec 2026');
	const proxy = await getDocumentProxy(bytes);
	const { text, totalPages } = await extractText(proxy, { mergePages: true });
	return { text: String(text), totalPages };
}

describe('the trust and security PDF for questionnaires', () => {
	it('fits on one A4 sheet with three portals each naming their longest list of providers', async () => {
		const { totalPages } = await readPdf([1, 2, 3].map(portalNumbered));
		expect(totalPages).toBe(1);
	});

	it('carries the page’s sections and each portal by name, and leaves out the section offering the PDF', async () => {
		const { text } = await readPdf([portalNumbered(1)]);
		expect(text).toContain('Who handles your data for us');
		expect(text).toContain('Made Up Portal 1');
		expect(text).toContain('printed 16 Dec 2026');
		expect(text).toContain('Your Business Today Ltd, registered in England and Wales, number 17329446');
		expect(text).not.toContain(questionnaireSectionHeading);
	});

	it('runs on to a second sheet rather than cut anything off when the page outgrows one', async () => {
		const portals = Array.from({ length: 12 }, (_, index) => portalNumbered(index + 1));
		const { text, totalPages } = await readPdf(portals);
		expect(totalPages).toBeGreaterThan(1);
		expect(text).toContain('Made Up Portal 12');
	});
});
