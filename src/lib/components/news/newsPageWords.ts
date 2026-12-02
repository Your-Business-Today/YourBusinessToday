import { organisationsCrumb } from '$lib/components/organisations/organisationCrumbs';
import { newsTabKeys, storiesOnTab, storyTabs, watchListTabLabel } from '$lib/data/news/newsTabs';
import type { Crumb } from '$lib/components/workspace/projectCrumbs';
import type { Tab } from '$lib/components/workspace/TabStrip.svelte';
import type { NewsSource } from '$lib/data/news/newsStoryRules';

export const newsTitle = 'Business News';

export const watchListTab = newsTabKeys.watchList;

/** The tabs of the organisation's Business News page: a tab for each kind of story, then the watch list set apart. */
export function newsTabs(stories: { source: NewsSource }[], watchedCount: number): Tab[] {
	const tabsOfStories = storyTabs.map(({ key, label }) => ({ key, label, count: storiesOnTab(stories, key).length }));
	const lastStoryTab = tabsOfStories.length - 1;
	const setApart = tabsOfStories.map((tab, position) => ({ ...tab, isSetApart: position === lastStoryTab }));
	return [...setApart, { key: watchListTab, label: watchListTabLabel, count: watchedCount }];
}

export function newsCrumbsFor(organisation: { id: string; name: string }): Crumb[] {
	return [organisationsCrumb, { label: organisation.name, href: `/organisations/${organisation.id}` }];
}

export function newsIntroduction(organisationName: string): string {
	return `The news that touches ${organisationName}’s business, gathered from what it watches. Only its own people and Your Business Today staff see it.`;
}
