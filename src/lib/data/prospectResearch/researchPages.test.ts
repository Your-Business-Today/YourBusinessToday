import { describe, expect, it } from 'vitest';
import { sourceKind } from '$lib/data/sourceKind';
import { validateBusinessBrainPage } from '$lib/server/businessBrain/validateBusinessBrainPage';
import { researchLimits, researchTopicOrder, researchTopics } from './researchTopics';
import { researchPageKind, researchPageOf } from './researchPages';

const readOn = 'https://example.co.uk/about';
const longestFinding = 'x'.repeat(researchLimits.longestFinding);
const longestAddress = `https://example.co.uk/${'a'.repeat(researchLimits.longestSourceUrl - 'https://example.co.uk/'.length)}`;

describe('a research finding as a page of the lead’s brain', () => {
	it.each(researchTopicOrder)('fits a page and a public source for %s, at the longest a finding can be', (topic) => {
		const page = validateBusinessBrainPage(researchPageOf({ topic, finding: longestFinding, sourceUrl: longestAddress, recordedAt: '2026-12-15T09:00:00Z' }));
		expect(page).toMatchObject({ kind: researchPageKind, body: longestFinding, source: { origin: longestAddress, kind: sourceKind.public } });
	});

	it('files each topic under a slug of its own, so a firm’s five findings are five pages', () => {
		const slugs = researchTopicOrder.map((topic) => researchPageOf({ topic, finding: 'Found.', sourceUrl: readOn, recordedAt: '' }).slug);
		expect(new Set(slugs).size).toBe(researchTopicOrder.length);
		expect(slugs).toContain('research-what-they-do');
	});

	it('keeps who decides with the people and how it runs with the process', () => {
		const partOf = (topic: (typeof researchTopicOrder)[number]) => researchPageOf({ topic, finding: 'Found.', sourceUrl: readOn, recordedAt: '' }).part;
		expect(partOf(researchTopics.whoDecides)).toBe('people');
		expect(partOf(researchTopics.howItRuns)).toBe('process');
	});
});
