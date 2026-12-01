import { storiesOnThePage, type NewsRelevance, type ReadNewsStory } from '$lib/data/news/newsStoryRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { newsStoriesTable, newsStoryColumns, newsStoryMarksTable, newsStoryOf, type NewsStoryRow } from './newsStoryRecord';
import type { NewsReader } from './readNewNewsStories';
import type { SupabaseClient } from '@supabase/supabase-js';

type MarkRow = { story_id: string; relevance: NewsRelevance | null };

/** The organisation's stories as the reader sees them on the News page: newest first, each with the reader's own mark. */
export async function readNewsStoriesFor(supabase: SupabaseClient, reader: NewsReader): Promise<ReadNewsStory[]> {
	const stories = await readNewestStories(supabase, reader.organisationId);
	const marks = await readMarks(supabase, reader);
	return stories.map((story) => ({ ...story, relevance: marks.get(story.id) ?? null }));
}

async function readNewestStories(supabase: SupabaseClient, organisationId: string) {
	const { data, error } = await supabase
		.from(newsStoriesTable)
		.select(newsStoryColumns)
		.eq('organisation_id', organisationId)
		.order('published_on', { ascending: false, nullsFirst: false })
		.order('filed_at', { ascending: false })
		.limit(storiesOnThePage);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as unknown as NewsStoryRow[]).map(newsStoryOf);
}

async function readMarks(supabase: SupabaseClient, reader: NewsReader): Promise<Map<string, NewsRelevance | null>> {
	const { data, error } = await supabase
		.from(newsStoryMarksTable)
		.select(`story_id, relevance, ${newsStoriesTable}!inner(organisation_id)`)
		.eq('account_id', reader.accountId)
		.eq(`${newsStoriesTable}.organisation_id`, reader.organisationId);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error !== null) throw error;
	return new Map((data as unknown as MarkRow[]).map((mark) => [mark.story_id, mark.relevance]));
}
