import { describe, expect, it, vi } from 'vitest';
import { pageKeepingWords, pageNotKeptYet, type PageKeeping } from '$lib/data/businessBrainPageKeeping';
import { retirePage } from './retirePage';
import { validatePageCheck, validatePageRetirement } from './validatePageKeeping';
import type { SupabaseClient } from '@supabase/supabase-js';

const pageId = '11111111-1111-4111-8111-111111111111';
const otherPageId = '22222222-2222-4222-8222-222222222222';
const retiredKeeping: PageKeeping = { ...pageNotKeptYet, retiredAt: '2026-12-01T09:00:00Z' };

const world = vi.hoisted(() => ({ keepings: new Map<string, unknown>(), kept: [] as unknown[], linked: [] as string[] }));

vi.mock('./readPageKeeping', () => ({ readPageKeeping: async (_supabase: unknown, _organisationId: string, id: string) => world.keepings.get(id) ?? null }));
vi.mock('../reviseBusinessBrainPage', () => ({
	readBusinessBrainPage: async (_supabase: unknown, _organisationId: string, id: string) => (world.keepings.has(id) ? { pageId: id, title: 'Opening hours' } : null),
	keepEarlierVersion: async (_supabase: unknown, standing: unknown) => void world.kept.push(standing)
}));
vi.mock('../linkPageToSuccessor', () => ({ linkPageToSuccessor: async (_supabase: unknown, _organisationId: string, _from: string, to: string) => void world.linked.push(to) }));

const updates: Record<string, unknown>[] = [];
const eq = () => ({ eq: async () => ({ error: null }) });
const supabase = { from: () => ({ update: (values: Record<string, unknown>) => (updates.push(values), { eq }) }) } as unknown as SupabaseClient;
const retirer = { organisationId: 'organisation', accountId: 'account' };

describe('keeping a page of the brain', () => {
	it('refuses an owner role longer than its column and an id that is not one', () => {
		expect(validatePageCheck({ pageId, ownerRole: 'r'.repeat(121) })).toContain('ownerRole');
		expect(validatePageCheck({ pageId: 'opening-hours' })).toContain('pageId');
		expect(validatePageCheck({ pageId, ownerRole: ' Office manager ' })).toEqual({ pageId, ownerRole: 'Office manager' });
		expect(validatePageRetirement({ pageId, foldedIntoPageId: 'the other one' })).toContain('foldedIntoPageId');
		expect(validatePageRetirement({ pageId })).toEqual({ pageId, foldedIntoPageId: null });
	});

	it('retires a page into another: dated, its words kept in its history, linked to its successor', async () => {
		world.keepings.set(pageId, pageNotKeptYet).set(otherPageId, pageNotKeptYet);
		expect(await retirePage(supabase, retirer, { pageId, foldedIntoPageId: otherPageId })).toBeNull();
		expect(world.kept).toHaveLength(1);
		expect(updates[0]).toMatchObject({ folded_into_page_id: otherPageId });
		expect(typeof updates[0].retired_at).toBe('string');
		expect(world.linked).toEqual([otherPageId]);
	});

	it('refuses a page already retired, one folded into itself, and one folded into a retired or missing page', async () => {
		world.keepings.set(pageId, pageNotKeptYet).set(otherPageId, retiredKeeping);
		expect(await retirePage(supabase, retirer, { pageId: otherPageId, foldedIntoPageId: null })).toBe(pageKeepingWords.alreadyRetired);
		expect(await retirePage(supabase, retirer, { pageId, foldedIntoPageId: pageId })).toBe(pageKeepingWords.foldedIntoItself);
		expect(await retirePage(supabase, retirer, { pageId, foldedIntoPageId: otherPageId })).toBe(pageKeepingWords.foldedIntoRetired);
		world.keepings.delete(otherPageId);
		expect(await retirePage(supabase, retirer, { pageId, foldedIntoPageId: otherPageId })).toBe(pageKeepingWords.noSuchFoldedInto);
		expect(updates).toHaveLength(1);
	});
});
