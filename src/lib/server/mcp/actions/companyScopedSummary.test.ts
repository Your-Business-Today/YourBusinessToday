import './companyScopeMocks';
import './companyScopeTodosMock';
import './companyScopeAgendaMocks';
import { describe, expect, it } from 'vitest';
import { buildAgenda } from '$lib/server/agent/buildAgenda';
import { caller, harbourview, ledgerline } from './companyScope.fixture';
import { nextTurnActions } from './nextTurnActions';
import { readCompanyScope, unreachableCompany } from '../companyScopeAccess';
import { summaryActions } from './summaryActions';

const [readSummary] = summaryActions;
const [nextTurn] = nextTurnActions;
const strangerId = '6f1c2d3e-0000-4000-8000-0000000000ff';

describe('the whole YBT summary, narrowed to one company', () => {
	it('shows only that company’s work and who to chase there, and says which company it is', async () => {
		const answer = await readSummary.run(caller, { showEverything: true, organisationId: harbourview.id });
		expect(answer).toContain('# What needs you at Harbourview Bakery');
		expect(answer).toContain('Service the oven');
		expect(answer).toContain('"Order the flour" on Shop Site');
		expect(answer).not.toContain('Choose the timber supplier');
		expect(answer).not.toContain('Book the dentist');
	});

	it('puts each company’s work and its chasing under the company’s heading when no company is given', async () => {
		const answer = String(await readSummary.run(caller, { showEverything: true }));
		const harbourAt = answer.indexOf(`# ${harbourview.name}`);
		const ledgerAt = answer.indexOf(`# ${ledgerline.name}`);
		expect(answer).toContain('Your work spans 3 companies');
		expect(answer.indexOf('Order the flour')).toBeGreaterThan(harbourAt);
		expect(answer.indexOf('Order the flour')).toBeLessThan(ledgerAt);
		expect(answer.indexOf('Book the dentist')).toBeGreaterThan(answer.indexOf('# To-dos with no company'));
	});

	it('refuses a company the caller is not on', async () => {
		expect(await readSummary.run(caller, { showEverything: true, organisationId: strangerId })).toBe(unreachableCompany);
		expect(await nextTurn.run(caller, { organisationId: strangerId })).toBe(unreachableCompany);
	});
});

describe('the one-item turn, narrowed to one company', () => {
	it('never raises an item, a chase or a to-do from outside that company', async () => {
		const companyScope = await readCompanyScope(caller, { organisationId: ledgerline.id });
		if (typeof companyScope === 'string') throw new Error(companyScope);
		const { items } = await buildAgenda(caller, { projectId: null, isBugsOnly: false, companyScope }, new Date());
		expect(items.map((item) => item.subjectTitle).sort()).toEqual(['Buy wood glue', 'Choose the timber supplier']);
	});
});
