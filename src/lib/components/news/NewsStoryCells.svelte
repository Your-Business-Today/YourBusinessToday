<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import NewsStoryMarkForm from './NewsStoryMarkForm.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { newsSourceLabels, storyDay, type ReadNewsStory } from '$lib/data/news/newsStoryRules';

	let { story, onRaise }: { story: ReadNewsStory; onRaise: () => void } = $props();
</script>

<RecordsCell label="Date">{formatBritishDate(storyDay(story))}</RecordsCell>
<RecordsCell kind="link">
	<a href={story.link} target="_blank" rel="noopener noreferrer external" class="hover:underline">{story.headline}</a>
</RecordsCell>
<RecordsCell label="Source">{newsSourceLabels[story.source]}</RecordsCell>
<RecordsCell label="Why it matched" isWideOnly>{story.matchReason}</RecordsCell>
<RecordsCell kind="actions">
	<div class="inline-flex flex-wrap items-center gap-2">
		<NewsStoryMarkForm {story} />
		<Button look="ghost" onclick={onRaise}>Raise</Button>
	</div>
</RecordsCell>
