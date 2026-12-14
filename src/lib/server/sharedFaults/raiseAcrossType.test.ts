import { describe, expect, it, vi } from 'vitest';
import { raiseAcrossType } from './raiseAcrossType';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';
import type { NewTaskSeed } from '$lib/server/projects/createTask';
import type { SupabaseClient } from '@supabase/supabase-js';

type Row = Record<string, unknown>;

const projectsTable = 'projects';
const tasksTable = 'tasks';

const { raisedSeeds } = vi.hoisted(() => ({ raisedSeeds: [] as { projectId: string; seed: { title: string; details: string; goalId: string | null } }[] }));

vi.mock('$lib/server/projects/createTask', () => ({
	createTask: async (_supabase: unknown, projectId: string, seed: { title: string; details: string; goalId: string | null }) => {
		raisedSeeds.push({ projectId, seed });
		return `fix-on-${projectId}`;
	}
}));
vi.mock('$lib/server/projectTypes/getAllProjectTypes', () => ({
	getAllProjectTypes: async () => [{ key: 'customer_portal', name: 'Customer portal', referenceProjectId: 'pfp', referenceProjectName: 'Jewel PFP Portal' }]
}));

const portal = (id: string, name: string, status: string): Row => ({
	id, name, status, project_type: 'customer_portal', repository_url: `https://github.com/example/${id}`
});
const projects: Row[] = [
	portal('pfp', 'Jewel PFP Portal', 'building'),
	portal('property-serve', 'Jewel Property Serve Portal', 'maintenance'),
	portal('conservaqua', 'ConservAqua Portal', 'building'),
	portal('bespoke', 'Bespoke Portal', 'on_hold'),
	portal('old', 'Old Portal', 'closed'),
	{ id: 'website', name: 'Jewel PFP Website', status: 'building', project_type: null }
];

type Update = { values: Row; ids: unknown[] };

/** One read or update of a table: projects are answered by their filters and by name, tasks' updates are kept. */
function fakeQuery(table: string, updates: Update[]) {
	let rows = table === projectsTable ? projects : [];
	let values: Row = {};
	const keepWhere = (isKept: (row: Row) => boolean) => {
		rows = rows.filter(isKept);
		return query;
	};
	const keepUpdate = (ids: unknown[]) => {
		updates.push({ values, ids });
		return Promise.resolve({ error: null });
	};
	const byName = () => [...rows].sort((one, other) => String(one.name).localeCompare(String(other.name)));
	const query = {
		select: () => query,
		update: (written: Row) => ((values = written), query),
		eq: (column: string, value: unknown) => keepWhere((row) => row[column] === value),
		neq: (column: string, value: unknown) => keepWhere((row) => row[column] !== value),
		in: (column: string, allowed: unknown[]): unknown => (table === tasksTable ? keepUpdate(allowed) : keepWhere((row) => allowed.includes(row[column]))),
		order: async () => ({ data: byName(), error: null })
	};
	return query;
}

function fakeSupabase(updates: Update[]): SupabaseClient {
	return { from: (table: string) => fakeQuery(table, updates) } as unknown as SupabaseClient;
}

const seed: NewTaskSeed = {
	title: 'FIX: the side bar hides the last menu item on a phone',
	details: 'Expected every menu item; the last is cut off below 400px.',
	dueDate: null,
	parentTaskId: null,
	waitsForTaskId: null,
	goalId: 'pfp-goal',
	kind: 'work'
};

describe('a FIX raised on every product of the type', () => {
	it('lands on each other active product, naming its own repository, and links them all as one fault', async () => {
		raisedSeeds.length = 0;
		const updates: Update[] = [];
		const raisedOn = parseProjectRecord(projects[0]);
		const siblings = await raiseAcrossType(fakeSupabase(updates), raisedOn, { taskId: 'first-fix', seed }, 'james');
		expect(siblings.map((sibling) => sibling.projectName)).toEqual(['ConservAqua Portal', 'Jewel Property Serve Portal']);
		expect(raisedSeeds.every(({ seed: raised }) => raised.title === seed.title && raised.goalId === null)).toBe(true);
		const [firstRaised] = raisedSeeds;
		const { details } = firstRaised.seed;
		expect(details).toContain(seed.details);
		expect(details).toContain('https://github.com/example/conservaqua');
		expect(updates).toEqual([{ values: { shared_fault_id: 'first-fix' }, ids: ['first-fix', 'fix-on-conservaqua', 'fix-on-property-serve'] }]);
	});

	it('gives a product on hold or closed none', async () => {
		raisedSeeds.length = 0;
		await raiseAcrossType(fakeSupabase([]), parseProjectRecord(projects[0]), { taskId: 'first-fix', seed }, 'james');
		expect(raisedSeeds.map(({ projectId }) => projectId)).not.toContain('bespoke');
		expect(raisedSeeds.map(({ projectId }) => projectId)).not.toContain('old');
	});
});
