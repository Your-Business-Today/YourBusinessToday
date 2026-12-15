import { beforeEach, describe, expect, it, vi } from 'vitest';
import { researchTopicOrder } from '$lib/data/prospectResearch/researchTopics';
import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';

const kept = vi.hoisted(() => ({
	findings: [] as ProspectFinding[],
	slugsFiled: [] as string[],
	opened: [] as string[],
	openingRefusal: null as string | null
}));

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('./findingWriter', () => ({ readFindings: async () => kept.findings }));
vi.mock('$lib/server/onboarding/openLeadOrganisation', () => ({
	openLeadOrganisation: async ({ clientId }: { clientId: string }) => {
		if (kept.openingRefusal !== null) return { refusal: kept.openingRefusal };
		kept.opened.push(clientId);
		return { organisation: { id: 'organisation-1', name: 'Harbour Lane Joinery' }, opening: 'created', companyName: 'Harbour Lane Joinery' };
	}
}));
vi.mock('$lib/server/businessBrain/ensureBusinessBrainPart', () => ({ ensureBusinessBrainPart: async (_service: unknown, _organisationId: string, part: string) => part }));
vi.mock('$lib/server/businessBrain/fileBusinessBrainSource', () => ({ fileBusinessBrainSource: async () => 'source-1' }));
vi.mock('$lib/server/businessBrain/fileBusinessBrainPage', () => ({
	findBusinessBrainPage: async (_service: unknown, _partId: string, slug: string) => (kept.slugsFiled.includes(slug) ? { pageId: slug, title: slug } : null),
	fileBusinessBrainPage: async (_service: unknown, _place: unknown, page: { slug: string }) => {
		kept.slugsFiled.push(page.slug);
		return { isNew: true, pageId: page.slug };
	}
}));

const { fileResearchOnLead } = await import('./fileResearchOnLead');

const lead = { clientId: 'client-1', companyNumber: '01234567', actorAccountId: 'james' };
const fiveFindings = researchTopicOrder.map((topic): ProspectFinding => ({ topic, finding: `Found on ${topic}.`, sourceUrl: 'https://example.co.uk/about', recordedAt: '2026-12-15T09:00:00Z' }));

describe('filing a picked firm’s research into its brain when it becomes a lead', () => {
	beforeEach(() => {
		Object.assign(kept, { findings: fiveFindings, slugsFiled: [], opened: [], openingRefusal: null });
	});

	it('opens the lead’s organisation with no press and files the five findings as five pages', async () => {
		expect(await fileResearchOnLead(lead)).toBe(researchTopicOrder.length);
		expect(kept.opened).toEqual([lead.clientId]);
		expect(kept.slugsFiled).toContain('research-who-decides');
	});

	it('files nothing twice when the lead is found on the register again', async () => {
		await fileResearchOnLead(lead);
		expect(await fileResearchOnLead(lead)).toBe(0);
		expect(kept.slugsFiled).toHaveLength(researchTopicOrder.length);
	});

	it.each([
		['a firm with no company number', { ...lead, companyNumber: '' }, fiveFindings, null],
		['a firm nobody researched', lead, [], null],
		['a company whose organisation cannot be opened in its name', lead, fiveFindings, 'Another organisation is already called Harbour Lane Joinery.']
	])('opens and files nothing for %s', async (firm, given, findings, openingRefusal) => {
		Object.assign(kept, { findings, openingRefusal });
		expect(await fileResearchOnLead(given)).toBe(0);
		expect(kept.opened).toEqual([]);
		expect(kept.slugsFiled).toEqual([]);
	});
});
