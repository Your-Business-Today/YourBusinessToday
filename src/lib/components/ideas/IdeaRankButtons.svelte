<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { ideaMoveLabels, type IdeaCategory, type IdeaMove } from '$lib/data/ideas/ideaRules';
	import { ideaMoveFields } from '$lib/data/ideas/ideaRankFields';
	import type { ControlIconKind } from '$lib/components/site/controlIcons';

	let { ideaId, shownCategory, isFirst, isLast }: { ideaId: string; shownCategory: IdeaCategory | null; isFirst: boolean; isLast: boolean } = $props();

	const moveIcons: Record<IdeaMove, ControlIconKind> = { top: 'arrowToTop', up: 'arrowUp', down: 'arrowDown' };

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
		<Button type="submit" name={ideaMoveFields.move} value={move} disabled={!isOffered} label={ideaMoveLabels[move]} isIconOnly>
			<LineIcon kind={moveIcons[move]} class="h-4 w-4 shrink-0" />
		</Button>
	{/each}
</form>
