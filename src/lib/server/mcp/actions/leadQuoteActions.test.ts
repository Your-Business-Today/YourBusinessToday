import { describe, expect, it } from 'vitest';
import { leadQuoteActions } from './leadQuoteActions';
import { isGatedByModuleRule } from '../organisationModuleGate';

function actionNamed(name: string) {
	const action = leadQuoteActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action ${name}`);
	return action;
}

describe('the lead quote actions', () => {
	it("are for anyone on an organisation with Sales, behind the module's rule, one writing and two reading", () => {
		expect(leadQuoteActions.map(({ name, module, audience, isWrite }) => ({ name, module, audience, isWrite }))).toEqual([
			{ name: 'file_lead_quote', module: 'sales', audience: 'everyone', isWrite: true },
			{ name: 'read_lead_quote', module: 'sales', audience: 'everyone', isWrite: false },
			{ name: 'list_quotes', module: 'sales', audience: 'everyone', isWrite: false }
		]);
		expect(leadQuoteActions.every(isGatedByModuleRule)).toBe(true);
	});

	it('tells a Claude to take every figure from the rates sheet or the person, and to give the whole quote', () => {
		const guidance = actionNamed('file_lead_quote').guidance ?? '';
		expect(guidance).toContain('quantity and unitPrice');
		expect(guidance).toContain('never from you');
		expect(guidance).toContain('read_lead_quote first');
	});
});
