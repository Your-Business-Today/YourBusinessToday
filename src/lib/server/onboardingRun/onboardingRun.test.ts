import { describe, expect, it } from 'vitest';
import { describeOnboardingRun } from '$lib/server/mcp/actions/describeOnboardingRun';
import { validateConnectorsFound } from '$lib/server/mcp/actions/recordConnectorsFound';
import { onboardingStep, stepsLeft, type OnboardingStanding } from './onboardingSteps';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const organisation = { id: 'org-1', name: 'Elm Row Property Care' } as Organisation;
const xero = { name: 'Xero', holds: 'Invoices, bills and the bank feed.' };
const emptyLead: OnboardingStanding = { firstTermsRefusal: null, connectors: [], hasDomain: false, hasBeforeMap: false, hasAiFirstMap: false, openCheckCandidateCount: 0 };
const everythingFiled: OnboardingStanding = { ...emptyLead, connectors: [xero], hasDomain: true, hasBeforeMap: true, hasAiFirstMap: true };

const runOf = (standing: OnboardingStanding) => describeOnboardingRun({ organisation, standing });

describe('the onboarding run', () => {
	it('takes the steps in order: first terms, connectors, domain, Before, AI-first, brain check', () => {
		const held = { ...emptyLead, firstTermsRefusal: 'Elm Row Property Care has not accepted the first terms.' };
		expect(stepsLeft(held)[0]).toBe(onboardingStep.firstTerms);
		const cases: [Partial<OnboardingStanding>, string][] = [
			[{}, onboardingStep.connectors],
			[{ connectors: [xero] }, onboardingStep.domain],
			[{ connectors: [xero], hasDomain: true }, onboardingStep.beforeMap],
			[{ connectors: [xero], hasDomain: true, hasBeforeMap: true }, onboardingStep.aiFirstMap]
		];
		for (const [filed, nextStep] of cases) expect(stepsLeft({ ...emptyLead, ...filed })[0]).toBe(nextStep);
		expect(stepsLeft({ ...everythingFiled, openCheckCandidateCount: 2 })).toEqual([onboardingStep.brainCheck]);
	});

	it('starts a broad first conversation on an empty lead and asks for the connectors', () => {
		const run = runOf(emptyLead);
		expect(run).toContain('**The next step: Connectors found.**');
		expect(run).toContain('broad first conversation');
		expect(run).toContain('record_organisation_connectors');
	});

	it('holds a lead that has not accepted the first terms to a Before drafted from what it told us', () => {
		const run = runOf({ ...emptyLead, firstTermsRefusal: 'Elm Row Property Care has not accepted the first terms.' });
		expect(run).toContain('has not accepted the first terms');
		expect(run).toContain('read nothing of its systems');
		expect(run).toContain('what the lead told us and what is public: call start_workflow_map_run');
	});

	it('asks only for what is missing where the rest is filed, handing out the run and not restating it', () => {
		const run = runOf({ ...everythingFiled, hasAiFirstMap: false });
		expect(run).toContain('- Done: Connectors found (Xero: Invoices, bills and the bank feed.)');
		expect(run).toContain('- To do: AI-first map filed');
		expect(run).toContain('start_workflow_map_run');
		expect(run).not.toContain('broad first conversation');
	});

	it('says nothing is missing when every step is done', () => {
		expect(runOf(everythingFiled)).toContain('Nothing is missing');
	});
});

describe('the connectors a Claude records', () => {
	it('keeps each name and what it holds, trimmed', () => {
		expect(validateConnectorsFound([{ name: ' Xero ', holds: ' Invoices. ' }])).toEqual([{ name: 'Xero', holds: 'Invoices.' }]);
	});

	it('refuses none, a name given twice, and a value missing or longer than its column', () => {
		expect(validateConnectorsFound([])).toMatchObject({ refusal: expect.stringContaining('missing') });
		expect(validateConnectorsFound([xero, { ...xero, name: 'xero' }])).toMatchObject({ refusal: expect.stringContaining('twice') });
		expect(validateConnectorsFound([{ name: 'Xero' }])).toMatchObject({ refusal: expect.stringContaining('holds') });
		expect(validateConnectorsFound([{ name: 'x'.repeat(121), holds: 'Invoices.' }])).toMatchObject({ refusal: expect.stringContaining('name') });
	});
});
