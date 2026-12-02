import { watchedThingColumns, watchedThingOf, type WatchedThingRow } from '$lib/server/news/watchedThingRecord';
import type { OrganisationModule } from '$lib/data/organisationModules';
import type { WatchedThing } from '$lib/data/news/watchListRules';
import type { SupabaseClient } from '@supabase/supabase-js';

const newsModule: OrganisationModule = 'news';

/** An organisation with Business News on, and everything on its watch list. */
export type NewsWatcher = { organisationId: string; watchList: WatchedThing[] };

type WatchListRow = WatchedThingRow & { organisation_id: string };

/** Every organisation with Business News on that watches at least one thing, so a gatherer reads the sources once for them all. */
export async function findNewsWatchers(supabase: SupabaseClient): Promise<NewsWatcher[]> {
	const organisationIds = await organisationsWithNewsOn(supabase);
	if (organisationIds.length === 0) return [];
	const { data, error } = await supabase
		.from('news_watch_list')
		.select(`organisation_id, ${watchedThingColumns}`)
		.in('organisation_id', organisationIds)
		.order('kind')
		.order('value');
	if (error !== null) throw error;
	return watchersOf(data as unknown as WatchListRow[]);
}

async function organisationsWithNewsOn(supabase: SupabaseClient): Promise<string[]> {
	const { data, error } = await supabase.from('organisation_modules').select('organisation_id').eq('module', newsModule).eq('is_on', true);
	if (error !== null) throw error;
	return (data as { organisation_id: string }[]).map((row) => row.organisation_id);
}

function watchersOf(rows: WatchListRow[]): NewsWatcher[] {
	const byOrganisation = new Map<string, WatchedThing[]>();
	for (const row of rows) {
		const watchList = byOrganisation.get(row.organisation_id) ?? [];
		watchList.push(watchedThingOf(row));
		byOrganisation.set(row.organisation_id, watchList);
	}
	return [...byOrganisation].map(([organisationId, watchList]) => ({ organisationId, watchList }));
}
