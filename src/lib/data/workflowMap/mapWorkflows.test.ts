import { describe, expect, it } from 'vitest';
import { sourceKind } from '$lib/data/sourceKind';
import { strayWorkflowStation, workflowStanding, workflowsOfProduct, workflowsOnMap } from './mapWorkflows';
import { amendableMap, amended, plainStation, refusalOf } from './tests/amendableMap';
import { stationState, type MapWorkflow, type WorkflowMapVersion } from './workflowMap';

const billAudit: MapWorkflow = {
	key: 'bill-audit',
	name: 'Bill audit to shared refund',
	startedBy: 'Sales ring a business about its water bills.',
	outcome: 'The share of the refund is invoiced.',
	stationKeys: ['call', 'check-bills', 'claim', 'share-invoice']
};

const liveStation = (key: string) => ({ ...plainStation(key), state: stationState.ours });

function mapWithLive(liveKeys: string[]): WorkflowMapVersion {
	const draft = amended({ workflows: [billAudit], stations: liveKeys.map((key) => ({ station: liveStation(key), lineKey: null, afterKey: null })) }).draft;
	return { ...draft, versionNumber: 1, recordedAt: '2026-12-15T09:00:00Z', sourceKind: sourceKind.ownSystems };
}

describe('where a workflow stands on a map', () => {
	it.each([
		{ liveKeys: [], standing: workflowStanding.notStarted },
		{ liveKeys: ['call', 'claim'], standing: workflowStanding.partLive },
		{ liveKeys: billAudit.stationKeys, standing: workflowStanding.live }
	])('is $standing with $liveKeys.length of its four stations in our products', ({ liveKeys, standing }) => {
		const [onMap] = workflowsOnMap(mapWithLive(liveKeys));
		expect(onMap.standing).toBe(standing);
		expect(onMap.liveCount).toBe(liveKeys.length);
		expect(onMap.stations.map((station) => station.key)).toEqual(billAudit.stationKeys);
	});
});

describe('a workflow never names a station its map does not hold', () => {
	it('names the first stray station of a whole map', () => {
		const stray = { ...billAudit, stationKeys: ['call', 'switch-supply'] };
		expect(strayWorkflowStation([billAudit, stray], amendableMap().lines)).toBe('Workflow "bill-audit" names station "switch-supply", which the map does not hold.');
		expect(strayWorkflowStation([billAudit], amendableMap().lines)).toBeNull();
	});

	it('refuses an amendment that puts a workflow through a station the map lacks', () => {
		const refusal = refusalOf({ workflows: [{ ...billAudit, stationKeys: ['call', 'switch-supply'] }] });
		expect(refusal).toContain('names station "switch-supply", which the map does not hold');
	});

	it('lets one amendment put the station and the workflow that passes it', () => {
		const station = { station: plainStation('switch-supply'), lineKey: 'sales', afterKey: null };
		const { draft, changes } = amended({ stations: [station], workflows: [{ ...billAudit, stationKeys: ['call', 'switch-supply'] }] });
		expect(draft.workflows.map((workflow) => workflow.stationKeys)).toEqual([['call', 'switch-supply']]);
		expect(changes.added).toContain('workflow "bill-audit"');
	});
});

describe('the workflows a product delivers', () => {
	const portalId = 'product-portal';
	const inPortal = { station: { ...plainStation('claim'), state: stationState.planned, productId: portalId }, lineKey: null, afterKey: null };
	const payroll = { ...billAudit, key: 'payroll', stationKeys: ['share-invoice'] };
	const after = { ...amended({ workflows: [billAudit, payroll], stations: [inPortal] }).draft, versionNumber: 1, recordedAt: '2026-12-15T09:00:00Z', sourceKind: sourceKind.ownSystems };
	const maps = { before: null, after, productNames: { [portalId]: 'Harbour Lane Portal' } };

	it('are those that pass a station the AI-first map puts in that product, and no others', () => {
		const delivered = workflowsOfProduct(maps, portalId);
		expect(delivered.map(({ workflow }) => workflow.key)).toEqual(['bill-audit']);
		expect(workflowsOfProduct(maps, 'another-product')).toEqual([]);
		expect(workflowsOfProduct({ ...maps, after: null }, portalId)).toEqual([]);
	});
});
