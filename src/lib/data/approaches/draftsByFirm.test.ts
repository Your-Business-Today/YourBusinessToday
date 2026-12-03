import { describe, expect, it } from 'vitest';
import { approachStates } from './approachRules';
import { draftsByFirm, draftsForFirmsNotListed } from './draftsByFirm';
import type { ProspectApproach } from './approach';

function approachTo(companyNumber: string, id: string, state: ProspectApproach['state'] = approachStates.drafted): ProspectApproach {
	return {
		id,
		batchId: 'batch-1',
		companyNumber,
		firmName: 'A firm',
		toEmail: 'hello@example.com',
		subject: 'Subject',
		body: 'Body',
		state,
		draftedAt: '2026-12-03T10:00:00Z',
		draftedBy: null,
		sentAt: null,
		optedOutAt: null,
		optOutToken: 'token',
		redraftAskedAt: null,
		redraftNote: null,
		paragraphFindings: null
	};
}

const approaches = [approachTo('001', 'a'), approachTo('001', 'b'), approachTo('002', 'c'), approachTo('003', 'd', approachStates.removed)];

describe('drafts sitting under their firm', () => {
	it('groups the drafts waiting for review by firm, leaving out those taken out', () => {
		const byFirm = draftsByFirm(approaches);
		expect(byFirm.get('001')?.map((draft) => draft.id)).toEqual(['a', 'b']);
		expect(byFirm.has('003')).toBe(false);
	});

	it('keeps the drafts for firms the list does not show', () => {
		expect(draftsForFirmsNotListed(approaches, ['001']).map((draft) => draft.id)).toEqual(['c']);
	});
});
