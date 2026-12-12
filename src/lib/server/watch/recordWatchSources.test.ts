import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const territoryId = '02d731bf-8d5e-40c9-82ac-3d84d387e945';
const organisationId = '9b2d4e60-0000-4000-8000-000000000021';
const managerId = '9b2d4e60-0000-4000-8000-000000000022';

vi.mock('$lib/server/patches/getPatch', () => ({ getPatch: async (_supabase: unknown, id: string) => (id === territoryId ? { id, name: 'Surbiton' } : null) }));
vi.mock('$lib/server/cashScreens/cashScreenWriter', () => ({ getCashScreen: async () => null }));
vi.mock('$lib/server/organisations/getOrganisation', () => ({ getOrganisation: async (_supabase: unknown, id: string) => ({ id, name: 'Acme' }) }));

const { resolveRecordWatchSource } = await import('./recordWatchSources');
const supabase = {} as SupabaseClient;

describe('resolveRecordWatchSource', () => {
	it("runs a territory's own pull and load under the territory's name", async () => {
		expect((await resolveRecordWatchSource(supabase, `patch_companies:${territoryId}`))?.name).toBe(`patch_companies:${territoryId}`);
		expect((await resolveRecordWatchSource(supabase, `patch_places:${territoryId}`))?.name).toBe(`patch_places:${territoryId}`);
	});

	it('runs the export of an organisation for the manager who asked', async () => {
		expect((await resolveRecordWatchSource(supabase, `organisation_export:${organisationId}:${managerId}`))?.name).toBe(`organisation_export:${organisationId}:${managerId}`);
	});

	it('runs nothing for a record that is not there, a key that is not an id or a name it does not know', async () => {
		expect(await resolveRecordWatchSource(supabase, 'patch_companies:02d731bf-0000-4000-8000-000000000000')).toBeNull();
		expect(await resolveRecordWatchSource(supabase, 'cash_screen:anything')).toBeNull();
		expect(await resolveRecordWatchSource(supabase, `organisation_export:${organisationId}:not-a-person`)).toBeNull();
		expect(await resolveRecordWatchSource(supabase, 'drop_everything')).toBeNull();
	});
});
