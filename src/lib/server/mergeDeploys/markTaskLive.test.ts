import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Project } from '$lib/server/projects/projectRecord';
import { markTaskLive } from './markTaskLive';

const board = vi.hoisted(() => ({ isAlreadyLive: false, told: [] as string[] }));

vi.mock('$lib/server/conversations/postMessage', () => ({
	postMessage: async (_supabase: unknown, _place: unknown, _author: unknown, sentence: string) => void board.told.push(sentence)
}));

const updatedRows = () => ({ data: board.isAlreadyLive ? [] : [{ id: 'task' }], error: null });
const update = { eq: () => update, is: () => update, select: async () => updatedRows() };
const supabase = { from: () => ({ update: () => update }) } as unknown as SupabaseClient;
const project = { id: 'project', ownerId: 'owner', defaultBranch: 'main' } as Project;

describe('marking a promoted task live', () => {
	beforeEach(() => Object.assign(board, { isAlreadyLive: false, told: [] }));

	it('tells the task its work is live', async () => {
		await markTaskLive(supabase, 'task', project, '2026-11-23T00:04:14Z', 'Live.');
		expect(board.told).toEqual(['Live.']);
	});

	it('tells a task already live nothing again', async () => {
		board.isAlreadyLive = true;
		await markTaskLive(supabase, 'task', project, '2026-11-26T00:04:44Z', 'Live.');
		expect(board.told).toEqual([]);
	});
});
