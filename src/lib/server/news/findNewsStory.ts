import { newsStoriesTable, newsStoryColumns, newsStoryOf, type NewsStoryRow } from './newsStoryRecord';
import type { NewsStory } from '$lib/data/news/newsStoryRules';
import type { SupabaseClient } from '@supabase/supabase-js';

/** One story in the organisation's news, or null when the organisation's news has none with that id. */
export async function findNewsStory(supabase: SupabaseClient, organisationId: string, storyId: string): Promise<NewsStory | null> {
	const { data, error } = await supabase.from(newsStoriesTable).select(newsStoryColumns).eq('organisation_id', organisationId).eq('id', storyId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return newsStoryOf(data as unknown as NewsStoryRow);
}
