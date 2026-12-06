<script lang="ts">
	import type { BoardPaperView } from '$lib/data/boardPaperViews';

	let { paper }: { paper: BoardPaperView } = $props();

	const addedLine = $derived(`${paper.whatItIs}, added by ${paper.addedByName}`);
</script>

<li class="flex flex-col gap-1 border-l-2 border-line-strong pl-3">
	{#if paper.href === null}
		<details>
			<summary class="cursor-pointer text-sm font-medium text-ink">{paper.title}</summary>
			<p class="mt-2 text-sm whitespace-pre-wrap text-ink-muted">{paper.text}</p>
		</details>
	{:else}
		<a href={paper.href} class="text-sm font-medium text-ink hover:text-action">{paper.title}</a>
	{/if}
	<p class="text-xs text-ink-subtle">{addedLine}</p>
</li>
