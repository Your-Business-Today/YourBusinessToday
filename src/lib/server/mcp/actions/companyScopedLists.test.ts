import './companyScopeMocks';
import './companyScopeTodosMock';
import { describe, expect, it } from 'vitest';
import { caller, harbourview, ledgerline } from './companyScope.fixture';
import { openWorkActions } from './openWorkActions';
import { unreachableCompany } from '../companyScopeAccess';
import { waitingActions } from './waitingActions';

const [listWaitingOnMe] = waitingActions;
const [readOpenWork] = openWorkActions;
const strangerId = '6f1c2d3e-0000-4000-8000-0000000000ff';

describe('what is waiting on me, narrowed to one company', () => {
	it('shows only that company’s asks, tasks and to-dos, and says which company it is', async () => {
		const answer = await listWaitingOnMe.run(caller, { organisationId: ledgerline.id });
		expect(answer).toContain('Everything that needs you at Ledgerline Joinery');
		expect(answer).toContain('Choose the timber supplier');
		expect(answer).toContain('Buy wood glue');
		expect(answer).not.toContain('Service the oven');
		expect(answer).not.toContain('Renew the shop lease');
		expect(answer).not.toContain('Book the dentist');
	});

	it('groups everything under each company’s heading when no company is given', async () => {
		const answer = String(await listWaitingOnMe.run(caller, {}));
		const harbourAt = answer.indexOf(`# ${harbourview.name}`);
		const ledgerAt = answer.indexOf(`# ${ledgerline.name}`);
		const unplacedAt = answer.indexOf('# To-dos with no company (1)');
		expect(answer).toContain('Your work spans 3 companies');
		expect(harbourAt).toBeGreaterThan(0);
		expect(answer.indexOf('Service the oven')).toBeGreaterThan(harbourAt);
		expect(answer.indexOf('Service the oven')).toBeLessThan(ledgerAt);
		expect(answer.indexOf('Choose the timber supplier')).toBeGreaterThan(ledgerAt);
		expect(answer.indexOf('Book the dentist')).toBeGreaterThan(unplacedAt);
		expect(unplacedAt).toBeGreaterThan(ledgerAt);
	});

	it('refuses a company the caller is not on, naming the field', async () => {
		expect(await listWaitingOnMe.run(caller, { organisationId: strangerId })).toBe(unreachableCompany);
		expect(await readOpenWork.run(caller, { organisationId: strangerId })).toBe(unreachableCompany);
		expect(unreachableCompany).toContain('organisationId');
	});
});

describe('the count of open work, narrowed to one company', () => {
	it('counts only that company’s work, the same items the list shows', async () => {
		const counted = await readOpenWork.run(caller, { organisationId: harbourview.id });
		expect(counted).toContain('# You have 3 open items at Harbourview Bakery');
		expect(counted).toContain('Renew the shop lease');
		expect(counted).toContain('Service the oven');
		expect(counted).not.toContain('Choose the timber supplier');
		const listed = await listWaitingOnMe.run(caller, { organisationId: harbourview.id });
		expect(listed).toContain('Renew the shop lease');
		expect(listed).toContain('Service the oven');
		expect(listed).not.toContain('Buy wood glue');
	});

	it('gives the total, then the count company by company, when no company is given', async () => {
		const counted = String(await readOpenWork.run(caller, {}));
		expect(counted).toContain('# You have 7 open items in all');
		expect(counted).toContain('# You have 3 open items at Harbourview Bakery');
		expect(counted).toContain('# You have 2 open items at Ledgerline Joinery');
		expect(counted).toContain('# To-dos with no company (1)');
	});
});
