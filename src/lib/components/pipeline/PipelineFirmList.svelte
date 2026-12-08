<script lang="ts">
	import { page } from '$app/state';
	import { showWhenOpen } from '$lib/client/showWhenOpen';
	import { districtsAsked, pipelineHref, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber }: { rows: PipelineRow[]; openCompanyNumber: string | null } = $props();

	const districts = $derived(districtsAsked(page.url));
</script>

<ul class="flex max-h-[70vh] flex-col overflow-y-auto md:h-full md:max-h-none">
	{#each rows as row (row.companyNumber)}
		{@const isOpen = row.companyNumber === openCompanyNumber}
		<li use:showWhenOpen={isOpen} class="border-b border-line last:border-b-0">
			<a
				href={pipelineHref(row.stage, row.companyNumber, districts)}
				data-sveltekit-noscroll
				aria-current={isOpen ? 'true' : undefined}
				class="flex min-w-0 flex-col border-l-2 px-4 py-2.5 transition hover:bg-raised"
				class:border-positive={isOpen}
				class:bg-raised={isOpen}
				class:border-transparent={!isOpen}
			>
				<span class="truncate font-display text-sm font-semibold text-ink">{row.name}</span>
				<span class="text-xs text-ink-subtle">{row.pickedFrom}</span>
				{#if row.stage === pipelineStages.skipped}
					<span class="mt-0.5 line-clamp-3 text-xs text-ink-muted">{row.line}</span>
				{/if}
			</a>
		</li>
	{/each}
</ul>
