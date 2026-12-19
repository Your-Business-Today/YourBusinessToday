import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it } from 'vitest';
import { actionsFor, findAction } from './actionRegistry';
import { goalLine } from './actions/describeGoal';
import { raisedAutocompleteClause, taskAutocompleteLine } from './actions/autocompleteTelling';
import { standingLine } from './standingLine';
import type { AccountStanding } from './resolveAccountStanding';
import type { Goal } from '$lib/server/goals/goalRecord';

const client = { accountId: 'katie', isStaff: false, isAdmin: false } as AccountStanding;
const staff = { accountId: 'james', isStaff: true, isAdmin: false } as AccountStanding;
const autocompleteActionNames = ['set_goal_autocomplete', 'set_task_autocomplete', 'read_autocomplete_register'];
const mentionsAutocomplete = /autocomplete/i;

const goal = {
	id: 'goal-1',
	projectId: 'project-1',
	title: 'Sales brochures are sent from the Portal',
	measure: '',
	status: 'open',
	horizon: 'current',
	priority: 1,
	isAutocomplete: false,
	workflowMapVersionId: null,
	workflowKey: null
} as Goal;

describe('autocomplete, which is how staff schedule builds', () => {
	it('is offered as an action to staff alone', () => {
		const offeredToClient = actionsFor(client, null).map(({ name }) => name);
		const offeredToStaff = actionsFor(staff, null).map(({ name }) => name);
		for (const name of autocompleteActionNames) {
			expect(offeredToClient).not.toContain(name);
			expect(offeredToStaff).toContain(name);
		}
	});

	it('is left out of a goal read by someone who is not staff', () => {
		expect(goalLine(goal, client.isStaff)).not.toMatch(mentionsAutocomplete);
		expect(goalLine(goal, staff.isStaff)).toContain('autocomplete off');
	});

	it('is left out of a task read by someone who is not staff', () => {
		expect(taskAutocompleteLine(false, null, client.isStaff)).toBeNull();
		expect(taskAutocompleteLine(false, null, staff.isStaff)).toBe('Autocomplete off, set on the task.');
	});

	it('is left out of what someone who is not staff is told on raising a task', () => {
		expect(raisedAutocompleteClause(false, client.isStaff)).toBe('');
		expect(raisedAutocompleteClause(true, staff.isStaff)).toBe(' with autocomplete on');
	});

	it('is never named in the guidance for raising a task, which everyone reads', () => {
		const guidance = findAction('create_task', client)?.guidance ?? '';
		expect(guidance).not.toMatch(mentionsAutocomplete);
	});

	it('gives way to a line saying building is Your Business Today’s for someone who is not staff', () => {
		expect(standingLine(client)).toContain('never yours to ask for');
		expect(standingLine(client)).not.toMatch(mentionsAutocomplete);
		expect(standingLine(staff)).toContain('You are staff at Your Business Today');
	});
});
