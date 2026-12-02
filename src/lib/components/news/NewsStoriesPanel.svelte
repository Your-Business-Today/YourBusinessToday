<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import NewsStoryCells from './NewsStoryCells.svelte';
	import RaiseNewsStoryForm from './RaiseNewsStoryForm.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { newsSourceLabels, storyDay, type ReadNewsStory } from '$lib/data/news/newsStoryRules';
	import type { RaiseProject } from '$lib/data/news/storyRaiseRules';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { title, organisationName, stories, projects }: { title: string; organisationName: string; stories: ReadNewsStory[]; projects: RaiseProject[] } =
		$props();

	let storyToRaise: ReadNewsStory | null = $state(null);
	let isRaiseOpen = $state(false);

	const columns: RecordsColumn<ReadNewsStory>[] = [
		{ key: 'day', label: 'Date', sortValue: storyDay },
		{ key: 'headline', label: 'Headline', sortValue: (story) => story.headline },
		{ key: 'source', label: 'Source', sortValue: (story) => newsSourceLabels[story.source] },
		{ key: 'matched', label: 'Why it matched', isWideOnly: true },
		{ key: 'mark', label: 'Mark' }
	];

	function openRaise(story: ReadNewsStory) {
		storyToRaise = story;
		isRaiseOpen = true;
	}
</script>

<DashboardPanel {title} count={stories.length}>
	<RecordsTable
		label={`${organisationName}’s Business News`}
		{columns}
		rows={stories}
		keyOf={(story) => story.id}
		isCardsOnPhone
		emptyMessage="No stories here yet. They arrive as the news is gathered and as your Claude files them."
	>
		{#snippet cells(story)}
			<NewsStoryCells {story} onRaise={() => openRaise(story)} />
		{/snippet}
	</RecordsTable>
</DashboardPanel>

<Modal title="Raise this story" bind:isOpen={isRaiseOpen}>
	{#if storyToRaise !== null}
		<RaiseNewsStoryForm story={storyToRaise} {projects} onRaised={() => (isRaiseOpen = false)} />
	{/if}
</Modal>
