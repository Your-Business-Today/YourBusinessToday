import { describe, expect, it, vi } from 'vitest';
import type { FirstTermsHold } from '$lib/server/leadFirstTerms/firstTermsHold';

const elmRow = { id: '33333333-3333-4333-8333-333333333333', name: 'Elm Row Property Care' };
const heldLead: FirstTermsHold = {
	company: { id: '44444444-4444-4444-8444-444444444444', name: 'Elm Row Property Care Ltd', stage: 'lead' },
	refusal: 'Elm Row Property Care Ltd has not accepted the first terms.'
};
const standing = vi.hoisted(() => ({ hold: null as FirstTermsHold | null, told: [] as string[] }));

vi.mock('$lib/server/leadFirstTerms/firstTermsHold', () => ({ firstTermsHoldOf: async () => standing.hold }));
vi.mock('$lib/server/leadFirstTerms/readToldAnswers', () => ({ readToldAnswers: async () => standing.told }));

const { walkBeforeFirstTerms } = await import('./walkBeforeFirstTerms');
const { runsBeforeFirstTerms } = await import('./describeRunBeforeFirstTerms');

describe('a run for a lead the first terms still hold back', () => {
	it('leaves the run to read the systems of an organisation nothing holds back', async () => {
		standing.hold = null;
		expect(await walkBeforeFirstTerms(elmRow, runsBeforeFirstTerms.workflowMap)).toBeNull();
	});

	it('drafts the Before map from the answers and what is public, filed as told, and gives the gaps', async () => {
		standing.hold = heldLead;
		standing.told = ['How many people work in the business? In the office: 4.'];
		const walk = await walkBeforeFirstTerms(elmRow, runsBeforeFirstTerms.workflowMap);
		expect(walk).toContain('**Workflow map run for Elm Row Property Care, before the first terms.**');
		expect(walk).toContain('reads nothing of its own systems');
		expect(walk).toContain('   - How many people work in the business? In the office: 4.');
		expect(walk).toContain(`read_business_brain_index and read_business_brain_page, organisationId ${elmRow.id}`);
		expect(walk).toContain(`file_workflow_map with organisationId ${elmRow.id}, stage before and sourceKind told`);
		expect(walk).toContain('questions to ask on the first call');
	});

	it('asks the person what the lead said when it has not answered the questions', async () => {
		standing.hold = heldLead;
		standing.told = [];
		const walk = await walkBeforeFirstTerms(elmRow, runsBeforeFirstTerms.workflowMap);
		expect(walk).toContain('They have not answered the pre-onboarding questions yet.');
	});

	it('models the domain from the same sources, one source a call, and reads back its open questions', async () => {
		standing.hold = heldLead;
		standing.told = ['What went wrong most recently, and what would you fix first? In a sentence: Quotes go out late.'];
		const walk = await walkBeforeFirstTerms(elmRow, runsBeforeFirstTerms.domain);
		expect(walk).toContain('**Domain run for Elm Row Property Care, before the first terms.**');
		expect(walk).toContain(`file_business_brain_domain with organisationId ${elmRow.id}, one source a call`);
		expect(walk).toContain(`read_business_brain_domain, organisationId ${elmRow.id}, ends with the questions`);
	});
});
