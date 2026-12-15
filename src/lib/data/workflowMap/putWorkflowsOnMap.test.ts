import { describe, expect, it } from 'vitest';
import { amendWorkflowMap } from './amendWorkflowMap';
import { amendableMap, amendment } from './tests/amendableMap';
import type { MapWorkflow, WorkflowMapDraft } from './workflowMap';

const billAudit: MapWorkflow = {
	key: 'bill-audit',
	name: 'Bill audit to shared refund',
	startedBy: 'Sales ring a business about its water bills.',
	outcome: 'The share of the refund is invoiced.',
	stationKeys: ['call', 'check-bills', 'claim']
};

const mapWithWorkflow = (): WorkflowMapDraft => ({ ...amendableMap(), workflows: [billAudit] });

const noStationRemoved = { lineKeys: [], handovers: [], arrivals: [] };

describe('amending a map that names workflows', () => {
	it('carries a workflow forward untouched when the amendment does not name it', () => {
		const result = amendWorkflowMap(mapWithWorkflow(), amendment({}));
		expect(result).toMatchObject({ draft: { workflows: [billAudit] } });
	});

	it('replaces a workflow whose key the map holds, in its place', () => {
		const shorter = { ...billAudit, stationKeys: ['call', 'check-bills'] };
		const result = amendWorkflowMap(mapWithWorkflow(), amendment({ workflows: [shorter] }));
		expect(result).toMatchObject({ draft: { workflows: [shorter] }, changes: { replaced: ['workflow "bill-audit"'] } });
	});

	it('refuses to remove a station a workflow still passes', () => {
		const remove = { ...noStationRemoved, stationKeys: ['claim'], workflowKeys: [] };
		const result = amendWorkflowMap(mapWithWorkflow(), amendment({ remove }));
		expect(result).toEqual({
			refusal:
				'Workflow "bill-audit" names station "claim", which the map does not hold. ' +
				'Put the workflow again without that station, or remove the workflow, in the same amendment.'
		});
	});

	it('removes the station once the same amendment removes the workflow', () => {
		const remove = { ...noStationRemoved, stationKeys: ['claim'], workflowKeys: ['bill-audit'] };
		const result = amendWorkflowMap(mapWithWorkflow(), amendment({ remove }));
		expect(result).toMatchObject({ draft: { workflows: [] } });
	});

	it('refuses to remove a workflow the map does not hold', () => {
		const remove = { ...noStationRemoved, stationKeys: [], workflowKeys: ['payroll'] };
		const result = amendWorkflowMap(mapWithWorkflow(), amendment({ remove }));
		expect(result).toEqual({ refusal: 'The map holds no workflow "payroll" to remove: read_workflow_map lists its workflows.' });
	});
});
