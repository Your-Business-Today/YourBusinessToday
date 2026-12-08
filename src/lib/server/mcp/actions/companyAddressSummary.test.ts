import './companyScopeMocks';
import './companyScopeTodosMock';
import './companyScopeAgendaMocks';
import { describe, expect, it } from 'vitest';
import { anotherCompanyThanFixed, readCompanyScope } from '../companyScopeAccess';
import { buildAgenda } from '$lib/server/agent/buildAgenda';
import { caller, harbourview, ledgerline } from './companyScope.fixture';
import { callerFixedToCompany, fixedCompanyLine } from '../companyConnection';
import { nextTurnActions } from './nextTurnActions';
import { summaryActions } from './summaryActions';
import type { McpCaller } from '../resolveMcpCaller';

const [readSummary] = summaryActions;
const [nextTurn] = nextTurnActions;

async function fixedTo(company: typeof harbourview): Promise<McpCaller> {
	const fixed = await callerFixedToCompany(caller, company.id);
	if (fixed === null) throw new Error(`Mira should reach ${company.name}`);
	return fixed;
}

describe('the summary and the turn through a connector address fixed to one company', () => {
	it('summarise only that company’s work and who to chase there, with no company passed', async () => {
		const answer = await readSummary.run(await fixedTo(harbourview), { showEverything: true });
		expect(answer).toContain('# What needs you at Harbourview Bakery');
		expect(answer).toContain('"Order the flour" on Shop Site');
		expect(answer).not.toContain('Choose the timber supplier');
		expect(answer).not.toContain('Book the dentist');
	});

	it('never raise a turn item from outside that company', async () => {
		const companyScope = await readCompanyScope(await fixedTo(ledgerline), {});
		if (typeof companyScope === 'string') throw new Error(companyScope);
		const { items } = await buildAgenda(caller, { projectId: null, isBugsOnly: false, companyScope }, new Date());
		expect(items.map((item) => item.subjectTitle).sort()).toEqual(['Buy wood glue', 'Choose the timber supplier']);
	});

	it('refuse another company on the summary and the turn by the field’s name', async () => {
		const atHarbourview = await fixedTo(harbourview);
		const refusal = anotherCompanyThanFixed(harbourview);
		expect(await readSummary.run(atHarbourview, { organisationId: ledgerline.id })).toBe(refusal);
		expect(await nextTurn.run(atHarbourview, { organisationId: ledgerline.id })).toBe(refusal);
	});
});

describe('what get_current_context says of the connection', () => {
	it('names the company a fixed connection reads, and that its lists show only that company’s work', async () => {
		const line = fixedCompanyLine(await fixedTo(harbourview));
		expect(line).toContain('This connection is fixed to Harbourview Bakery');
		expect(line).toContain('show only Harbourview Bakery\'s work');
	});

	it('says nothing of a company through the plain address', () => {
		expect(fixedCompanyLine(caller)).toBeNull();
	});
});
