<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { newsRelevanceLabels, newsRelevances, type ReadNewsStory } from '$lib/data/news/newsStoryRules';

	let { story }: { story: ReadNewsStory } = $props();

	const tracker = new FormTracker();
	const markedLook = 'primary';
	const unmarkedLook = 'secondary';
</script>

<form method="POST" action="?/markStory" use:enhance={tracker.submit()} class="inline-flex gap-1" aria-label="Mark this story">
	<input type="hidden" name="storyId" value={story.id} />
	{#each newsRelevances as relevance (relevance)}
		{@const isMarked = story.relevance === relevance}
		<Button type="submit" name="relevance" value={relevance} look={isMarked ? markedLook : unmarkedLook} disabled={tracker.isSaving}>
			{newsRelevanceLabels[relevance]}
		</Button>
	{/each}
</form>
