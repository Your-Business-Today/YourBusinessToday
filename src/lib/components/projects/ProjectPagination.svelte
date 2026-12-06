<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	let {
		pageNumber = $bindable(),
		pageCount
	}: {
		pageNumber: number;
		pageCount: number;
	} = $props();

	const hasPreviousPage = $derived(pageNumber > 1);
	const hasNextPage = $derived(pageNumber < pageCount);
</script>

{#if pageCount > 1}
	<nav aria-label="Project pages" class="flex items-center justify-between gap-4">
		{#if hasPreviousPage}
			<button
				type="button"
				onclick={() => (pageNumber -= 1)}
				class="inline-flex items-center gap-1 rounded border border-line px-4 py-1.5 font-display text-sm text-ink-muted
					transition hover:border-action hover:text-action"
			>
				<LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />Previous
			</button>
		{:else}
			<span></span>
		{/if}
		<span class="font-display text-sm text-ink-subtle">Page {pageNumber} of {pageCount}</span>
		{#if hasNextPage}
			<button
				type="button"
				onclick={() => (pageNumber += 1)}
				class="inline-flex items-center gap-1 rounded border border-line px-4 py-1.5 font-display text-sm text-ink-muted
					transition hover:border-action hover:text-action"
			>
				Next<LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" />
			</button>
		{:else}
			<span></span>
		{/if}
	</nav>
{/if}
