<script lang="ts">
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows, openCompanyNumber }: { rows: PipelineRow[]; openCompanyNumber: string | null } = $props();

	function showWhenOpen(element: HTMLElement, isOpen: boolean) {
		const reveal = (isShown: boolean) => isShown && element.scrollIntoView({ block: 'nearest' });
		reveal(isOpen);
		return { update: reveal };
	}
</script>

<ul class="flex max-h-[70vh] flex-col overflow-y-auto">
	{#each rows as row (row.companyNumber)}
		{@const isOpen = row.companyNumber === openCompanyNumber}
		<li use:showWhenOpen={isOpen} class="border-b border-hairline last:border-b-0">
			<a
				href={pipelineHref(row.stage, row.companyNumber)}
				data-sveltekit-noscroll
				aria-current={isOpen ? 'true' : undefined}
				class="flex min-w-0 flex-col border-l-2 px-4 py-2.5 transition hover:bg-carriage-raised"
				class:border-go={isOpen}
				class:bg-carriage-raised={isOpen}
				class:border-transparent={!isOpen}
			>
				<span class="truncate font-display text-sm font-semibold text-chalk">{row.name}</span>
				<span class="text-xs text-chalk-subtle">{row.companyNumber}</span>
			</a>
		</li>
	{/each}
</ul>
