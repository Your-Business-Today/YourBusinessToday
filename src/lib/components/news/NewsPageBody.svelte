<script lang="ts">
	import NewsStoriesPanel from './NewsStoriesPanel.svelte';
	import NewsWatchListPanel from './NewsWatchListPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { newsTabs, watchListTab } from './newsPageWords';
	import { newsTabKeys, storiesOnTab } from '$lib/data/news/newsTabs';
	import type { ReadNewsStory } from '$lib/data/news/newsStoryRules';
	import type { RaiseProject } from '$lib/data/news/storyRaiseRules';
	import type { WatchedThing, WatchedThingGiven } from '$lib/data/news/watchListRules';

	let {
		organisationName,
		stories,
		watchList,
		suggestions,
		projects,
		canKeepWatchList
	}: {
		organisationName: string;
		stories: ReadNewsStory[];
		watchList: WatchedThing[];
		suggestions: WatchedThingGiven[];
		projects: RaiseProject[];
		canKeepWatchList: boolean;
	} = $props();

	const tabs = $derived(newsTabs(stories, watchList.length));
	let selectedTab: string = $state(newsTabKeys.all);
	const selectedLabel = $derived(tabs.find((tab) => tab.key === selectedTab)?.label ?? '');
	const isOnWatchList = $derived(selectedTab === watchListTab);
</script>

<TabStrip {tabs} bind:selectedKey={selectedTab} />
{#if isOnWatchList}
	<NewsWatchListPanel {organisationName} {watchList} {suggestions} canKeep={canKeepWatchList} />
{:else}
	<NewsStoriesPanel title={selectedLabel} {organisationName} stories={storiesOnTab(stories, selectedTab)} {projects} />
{/if}
