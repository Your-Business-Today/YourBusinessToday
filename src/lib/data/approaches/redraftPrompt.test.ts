import { describe, expect, it } from 'vitest';
import { approachStates } from './approachRules';
import { contextPlaceholder, redraftPromptFor } from './redraftPrompt';
import type { ProspectApproach } from './approach';

const approach: ProspectApproach = {
	id: '6f1c2b1e-1111-4222-8333-944455556666',
	batchId: 'batch-1',
	companyNumber: '00168412',
	firmName: 'Surbiton Masonic Hall Limited',
	toEmail: 'info@glenmorehouse.co.uk',
	subject: 'Taking the booking admin off Glenmore House',
	body: 'Hello,\n\nWould you be open to a 20 minute call?',
	state: approachStates.drafted,
	draftedAt: '2026-12-03T10:00:00Z',
	draftedBy: null,
	sentAt: null,
	optedOutAt: null,
	optOutToken: 'token',
	redraftAskedAt: null,
	redraftNote: null,
	paragraphFindings: null
};

describe('the prompt a reviewer copies to redraft one approach', () => {
	const prompt = redraftPromptFor(approach);

	it('names the firm, the draft and the action that replaces its wording', () => {
		expect(prompt).toContain('Surbiton Masonic Hall Limited (company number 00168412, to info@glenmorehouse.co.uk)');
		expect(prompt).toContain(`approachId ${approach.id}`);
		expect(prompt).toContain('redraft_prospect_approach');
	});

	it('carries the draft as it stands and a place for the reviewer’s own context', () => {
		expect(prompt).toContain('Subject: Taking the booking admin off Glenmore House');
		expect(prompt).toContain('Would you be open to a 20 minute call?');
		expect(prompt).toContain(contextPlaceholder);
	});

	it('carries the note left with a Rerun', () => {
		const withNote = redraftPromptFor({ ...approach, redraftNote: 'Lead with room hire' });
		expect(withNote).toContain('Already asked for on the Approaches page: Lead with room hire');
	});
});
