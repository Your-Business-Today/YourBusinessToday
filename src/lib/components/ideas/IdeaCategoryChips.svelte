<script lang="ts">
	import { filterChipClasses } from '$lib/components/projects/filterChipClasses';
	import { ideaCountsByCategory, type Idea } from '$lib/data/ideas/idea';
	import { ideaCategories, ideaCategoryLabels, type IdeaCategory } from '$lib/data/ideas/ideaRules';

	let { ideas, chosenCategory = $bindable() }: { ideas: Idea[]; chosenCategory: IdeaCategory | null } = $props();

	const counts = $derived(ideaCountsByCategory(ideas, ideaCategories));
</script>

{#if counts.length > 0}
	<div role="group" aria-label="Filter by category" class="flex flex-wrap items-center gap-2">
		<span class="text-xs text-ink-subtle">Category</span>
		<button type="button" aria-pressed={chosenCategory === null} onclick={() => (chosenCategory = null)} class={filterChipClasses(chosenCategory === null)}>
			All {ideas.length}
		</button>
		{#each counts as { category, count } (category)}
			{@const isChosen = category === chosenCategory}
			<button type="button" aria-pressed={isChosen} onclick={() => (chosenCategory = category)} class={filterChipClasses(isChosen)}>
				{ideaCategoryLabels[category]} {count}
			</button>
		{/each}
	</div>
{/if}
