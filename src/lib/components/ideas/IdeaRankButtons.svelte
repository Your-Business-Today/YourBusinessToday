<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { ideaMoveLabels, type IdeaCategory, type IdeaMove } from '$lib/data/ideas/ideaRules';
	import { ideaMoveFields } from '$lib/data/ideas/ideaRankFields';
	import { moveIdeaLabel } from './ideaWords';

	let { ideaId, summary, shownCategory, isFirst, isLast }: { ideaId: string; summary: string; shownCategory: IdeaCategory | null; isFirst: boolean; isLast: boolean } = $props();

	const moves: { move: IdeaMove; isOffered: boolean }[] = $derived([
		{ move: 'top', isOffered: !isFirst },
		{ move: 'up', isOffered: !isFirst },
		{ move: 'down', isOffered: !isLast }
	]);
</script>

<form method="POST" action="?/moveIdea" use:enhance class="inline-flex gap-1">
	<input type="hidden" name={ideaMoveFields.ideaId} value={ideaId} />
	{#if shownCategory !== null}<input type="hidden" name={ideaMoveFields.category} value={shownCategory} />{/if}
	{#each moves as { move, isOffered } (move)}
		<Button type="submit" name={ideaMoveFields.move} value={move} disabled={!isOffered} label={moveIdeaLabel(ideaMoveLabels[move], summary)}>{ideaMoveLabels[move]}</Button>
	{/each}
</form>
