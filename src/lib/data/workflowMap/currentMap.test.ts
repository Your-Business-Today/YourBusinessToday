import { describe, expect, it } from 'vitest';
import { sourceKind } from '$lib/data/sourceKind';
import { currentMapOf, mapOfView } from './currentMap';
import { stationState, type MapStation, type StationState, type WorkflowMapVersion } from './workflowMap';

function station(key: string, state: StationState, doneIn: string): MapStation {
	const words = { takesIn: [], produces: [], takesInThings: [], producesThings: [] };
	return { key, name: key, summary: `${key} is done`, doneIn, isOutput: false, state, productId: null, ...words };
}

function mapOf(stage: 'before' | 'after', stations: MapStation[], goesWrong: string | null): WorkflowMapVersion {
	const handovers = [{ fromKey: 'quote', toKey: 'invoice', handedOver: 'the accepted quote', goesWrong }];
	const lines = [{ key: 'office', name: 'Office', kind: 'role' as const, stations }];
	return { stage, lines, handovers, arrivals: [], workflows: [], versionNumber: 1, recordedAt: '2026-12-15T09:00:00Z', sourceKind: sourceKind.ownSystems };
}

const before = mapOf('before', [station('quote', stationState.elsewhere, 'a spreadsheet'), station('invoice', stationState.elsewhere, 'Xero')], 'retyped by hand');

function mapsWith(after: WorkflowMapVersion | null, earlier: WorkflowMapVersion | null = before) {
	return { before: earlier, after, productNames: {} };
}

describe('the Current map', () => {
	it('is not shown until an AI-first map is filed', () => {
		expect(currentMapOf(mapsWith(null))).toBeNull();
	});

	it('shows a planned station where the Before has it done, and its hand-over as it still goes wrong', () => {
		const after = mapOf('after', [station('quote', stationState.planned, 'the portal'), station('invoice', stationState.elsewhere, 'Xero')], null);
		const current = currentMapOf(mapsWith(after));
		expect(current?.lines[0].stations[0]).toMatchObject({ state: stationState.elsewhere, doneIn: 'a spreadsheet' });
		expect(current?.handovers[0].goesWrong).toBe('retyped by hand');
	});

	it('changes when the station goes live', () => {
		const after = mapOf('after', [station('quote', stationState.ours, 'the portal'), station('invoice', stationState.elsewhere, 'Xero')], null);
		const current = currentMapOf(mapsWith(after));
		expect(current?.lines[0].stations[0]).toMatchObject({ state: stationState.ours, doneIn: 'the portal' });
		expect(current?.handovers[0].goesWrong).toBeNull();
	});

	it('keeps a planned station as filed when the Before never held it', () => {
		const after = mapOf('after', [station('quote', stationState.planned, 'the portal'), station('remind', stationState.planned, 'the portal')], null);
		expect(currentMapOf(mapsWith(after))?.lines[0].stations[1].state).toBe(stationState.planned);
		expect(currentMapOf(mapsWith(after, null))).toBe(after);
	});

	it('is one of three views of the filed maps', () => {
		expect(mapOfView(mapsWith(null), 'before')).toBe(before);
		expect(mapOfView(mapsWith(null), 'current')).toBeNull();
	});
});
