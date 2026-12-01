import type { NewsSource } from './newsStoryRules';

/** The tabs of the News page, in the order the page shows them; the watch list comes last, set apart. */
export const newsTabKeys = {
	all: 'all',
	regulation: 'regulation',
	tenders: 'tenders',
	companies: 'companies',
	fromClaude: 'from-claude',
	watchList: 'watch-list'
} as const;

export type NewsTabKey = (typeof newsTabKeys)[keyof typeof newsTabKeys];

/** A tab that lists stories: what it is called and the sources it shows. */
type StoryTab = { key: NewsTabKey; label: string; sources: NewsSource[] | null };

export const storyTabs: StoryTab[] = [
	{ key: newsTabKeys.all, label: 'All', sources: null },
	{ key: newsTabKeys.regulation, label: 'Regulation', sources: ['gov_uk'] },
	{ key: newsTabKeys.tenders, label: 'Tenders', sources: ['tender'] },
	{ key: newsTabKeys.companies, label: 'Companies', sources: ['gazette', 'companies_house'] },
	{ key: newsTabKeys.fromClaude, label: 'From your Claude', sources: ['filed_by_claude'] }
];

export const watchListTabLabel = 'Watch list';

/** The stories a tab shows: every story on All, else those from the tab's sources. */
export function storiesOnTab<Story extends { source: NewsSource }>(stories: Story[], tabKey: string): Story[] {
	const tab = storyTabs.find((candidate) => candidate.key === tabKey);
	const sources = tab?.sources ?? null;
	if (sources === null) return stories;
	return stories.filter((story) => sources.includes(story.source));
}
