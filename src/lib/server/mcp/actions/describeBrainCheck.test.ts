import { describe, expect, it } from 'vitest';
import { brainCheckKind } from '$lib/data/brainCheck';
import { describeBrainCheck } from './describeBrainCheck';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const organisation = { id: 'org-1', name: 'Harbour Lane Consulting' } as Organisation;
const thin = { kind: brainCheckKind.thin, finding: '"Quoting" says less than a line or two.', pages: [{ pageId: 'page-1', title: 'Quoting' }] };

describe('the brain check as a Claude reads it', () => {
	it('says nothing is open when the site finds no candidates, with the Check tab', () => {
		const walk = describeBrainCheck(organisation, []);
		expect(walk).toContain('Nothing is open');
		expect(walk).toContain('/organisations/org-1/business-brain?tab=check');
	});

	it('lists each candidate with its kind and the page to read, and the four ways to settle it', () => {
		const walk = describeBrainCheck(organisation, [thin]);
		expect(walk).toContain('The site found 1 candidates');
		expect(walk).toContain('(kind thin)');
		expect(walk).toContain('Quoting: page-1');
		for (const way of ['Revise', 'Fold', 'Retire', 'Keep']) expect(walk).toContain(`**${way}:**`);
		expect(walk).toContain('keep_business_brain_check_candidate');
	});
});
