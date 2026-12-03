import { validateFiledStory } from '$lib/server/news/validateFiledStory';
import { newsStoriesTable } from '$lib/server/news/newsStoryRecord';
import type { FiledStory, NewsSource } from '$lib/data/news/newsStoryRules';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A story a nightly gatherer found for one organisation, in the shape a client's Claude files one. */
export type GatheredStory = { organisationId: string; story: Record<string, unknown> };

/** How many of a night's stories were new, already in the news, or did not fit their columns and were left out. */
export type GatheringTally = { filed: number; alreadyFiled: number; didNotFit: number };

const oneStoryPerLink = 'organisation_id,link';

/** Files each story that fits its columns, once per organisation and link; a story already there is left as it is. */
export async function fileGatheredStories(supabase: SupabaseClient, source: NewsSource, gathered: GatheredStory[]): Promise<GatheringTally> {
	const checked = gathered.map(({ organisationId, story }) => ({ organisationId, story: validateFiledStory(story) }));
	const fitting = checked.filter((entry): entry is { organisationId: string; story: FiledStory } => typeof entry.story !== 'string');
	const didNotFit = checked.length - fitting.length;
	if (fitting.length === 0) return { filed: 0, alreadyFiled: 0, didNotFit };
	const rows = fitting.map(({ organisationId, story }) => storyRowOf(source, organisationId, story));
	const { data, error } = await supabase.from(newsStoriesTable).upsert(rows, { onConflict: oneStoryPerLink, ignoreDuplicates: true }).select('id');
	if (error !== null) throw error;
	const filed = (data ?? []).length;
	return { filed, alreadyFiled: fitting.length - filed, didNotFit };
}

function storyRowOf(source: NewsSource, organisationId: string, story: FiledStory) {
	return {
		organisation_id: organisationId,
		source,
		headline: story.headline,
		link: story.link,
		published_on: story.publishedOn,
		watched_thing_id: story.watchedThingId,
		match_reason: story.matchReason,
		note: story.note
	};
}

/** The night's tally in one line for the watch run's note. */
export function describeTally(day: string, read: number, tally: GatheringTally): string {
	const leftOut = tally.didNotFit === 0 ? '' : `, ${tally.didNotFit} did not fit and were left out`;
	return `${day}: ${read} read, ${tally.filed} filed, ${tally.alreadyFiled} already in the news${leftOut}.`;
}
