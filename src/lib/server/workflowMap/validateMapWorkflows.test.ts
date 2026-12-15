import { describe, expect, it } from 'vitest';
import { amendableMap } from '$lib/data/workflowMap/tests/amendableMap';
import { workflowMapLimits } from '$lib/data/workflowMap/workflowMapLimits';
import { validateMapWorkflows } from './validateMapWorkflows';

const billAudit = {
	key: 'bill-audit',
	name: 'Bill audit to shared refund',
	startedBy: 'Sales ring a business about its water bills.',
	outcome: 'The share of the refund is invoiced.',
	stationKeys: ['call', 'check-bills', 'claim']
};

const { lines } = amendableMap();
const tooLong = 'x'.repeat(workflowMapLimits.startedByLength + 1);

describe('the workflows a map is filed with', () => {
	it('reads a workflow whose every value fits and whose stations the map holds', () => {
		expect(validateMapWorkflows([billAudit], lines)).toEqual([billAudit]);
		expect(validateMapWorkflows(undefined, lines)).toEqual([]);
	});

	it.each([
		{ name: 'a key that is not lower-case words joined by hyphens', workflow: { ...billAudit, key: 'Bill Audit' }, says: 'key' },
		{ name: 'no name', workflow: { ...billAudit, name: '' }, says: 'Workflow "bill-audit" name is missing.' },
		{ name: 'no outcome', workflow: { ...billAudit, outcome: undefined }, says: 'Workflow "bill-audit" outcome is missing.' },
		{ name: 'what starts it over its limit', workflow: { ...billAudit, startedBy: tooLong }, says: 'startedBy' },
		{ name: 'no stations', workflow: { ...billAudit, stationKeys: [] }, says: 'names no station' },
		{ name: 'a station the map does not hold', workflow: { ...billAudit, stationKeys: ['call', 'payroll'] }, says: 'names station "payroll"' }
	])('refuses $name, and never repairs it', ({ workflow, says }) => {
		expect(validateMapWorkflows([workflow], lines)).toEqual({ refusal: expect.stringContaining(says) });
	});

	it('refuses two workflows with one key', () => {
		expect(validateMapWorkflows([billAudit, billAudit], lines)).toEqual({ refusal: 'Workflow key "bill-audit" is used twice: each workflow has its own key.' });
	});
});
