import { describe, expect, it } from 'vitest';
import { sourceKind } from '$lib/data/sourceKind';
import { lineKind, mapStage } from '$lib/data/workflowMap/workflowMap';
import { fakeMapDatabase } from './juneMap/fakeMapDatabase';
import { juneDraft } from './juneMap/juneDraft';
import { fileWorkflowMap } from './fileWorkflowMap';
import { readLatestWorkflowMap } from './readLatestWorkflowMap';
import type { WorkflowMapDraft } from '$lib/data/workflowMap/workflowMap';

const organisationId = '097dd5ab-de8d-46c6-b53f-3f6587b78f3c';
const recordedBy = '94673648-0000-4000-8000-000000000000';

describe('filing the June map of Jewel Bespoke Build and reading it back', () => {
	it('reads back the same six roles, 29 tasks and seven hand-overs, in their order', async () => {
		const supabase = fakeMapDatabase();
		const draft = juneDraft();
		const versionNumber = await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft });
		const filed = await readLatestWorkflowMap(supabase, organisationId, mapStage.before);
		expect(versionNumber).toBe(1);
		expect(filed).toEqual({ ...draft, versionNumber: 1, recordedAt: '2026-11-13T05:00:00Z', sourceKind: sourceKind.ownSystems });
		expect(filed?.lines).toHaveLength(6);
		expect(filed?.lines.flatMap((line) => line.stations)).toHaveLength(29);
		expect(filed?.handovers).toHaveLength(7);
	});

	it('numbers each filing of a stage after the last, and keeps Before and After apart', async () => {
		const supabase = fakeMapDatabase();
		const draft = juneDraft();
		await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft });
		const secondBefore = await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft });
		const firstAfter = await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft: { ...draft, stage: mapStage.after } });
		expect([secondBefore, firstAfter]).toEqual([2, 1]);
		const latestBefore = await readLatestWorkflowMap(supabase, organisationId, mapStage.before);
		expect(latestBefore?.versionNumber).toBe(2);
	});

	it('reads back each line kind and every arrival from outside, in their order', async () => {
		const supabase = fakeMapDatabase();
		const draft = juneDraft();
		const [compliance, ...otherLines] = draft.lines;
		const arrivals = [
			{ whatArrives: 'Subcontractor enquiry', arrivesFrom: 'a subcontractor', stationKey: 'subbie-onboarding' },
			{ whatArrives: 'Month end', arrivesFrom: 'the calendar, on the last day of the month', stationKey: 'cvr' }
		];
		const withKinds = { ...draft, lines: [{ ...compliance, kind: lineKind.outsideParty }, ...otherLines], arrivals };
		await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft: withKinds });
		const filed = await readLatestWorkflowMap(supabase, organisationId, mapStage.before);
		expect(filed?.lines.map((line) => line.kind).slice(0, 2)).toEqual([lineKind.outsideParty, lineKind.role]);
		expect(filed?.arrivals).toEqual(arrivals);
	});

	it('reads a map filed before lines had kinds as every line a role, with no arrivals', async () => {
		const supabase = fakeMapDatabase();
		const { lines, ...rest } = juneDraft();
		const linesWithoutKinds = lines.map((line) => ({ key: line.key, name: line.name, stations: line.stations }));
		const filedBefore = { ...rest, arrivals: undefined, lines: linesWithoutKinds };
		await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft: filedBefore as unknown as WorkflowMapDraft });
		const filed = await readLatestWorkflowMap(supabase, organisationId, mapStage.before);
		expect(new Set(filed?.lines.map((line) => line.kind))).toEqual(new Set([lineKind.role]));
		expect(filed?.arrivals).toEqual([]);
	});

	it('keeps the kind of place a version was drawn from, and reads a version filed without one as their own systems', async () => {
		const supabase = fakeMapDatabase();
		const draft = juneDraft();
		await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.told, draft });
		const told = await readLatestWorkflowMap(supabase, organisationId, draft.stage);
		expect(told?.sourceKind).toBe(sourceKind.told);
		await fileWorkflowMap(supabase, { organisationId, recordedBy, sourceKind: sourceKind.ownSystems, draft });
		const fromTheirSystems = await readLatestWorkflowMap(supabase, organisationId, draft.stage);
		expect(fromTheirSystems?.sourceKind).toBe(sourceKind.ownSystems);
	});
});
