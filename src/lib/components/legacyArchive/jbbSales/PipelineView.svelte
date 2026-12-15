<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FigureTiles from './FigureTiles.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PipelineColumnView from './PipelineColumnView.svelte';
	import PipelineOutcomeView from './PipelineOutcomeView.svelte';
	import type { SalesPipelinePage } from '$lib/server/legacyArchives/jbb/sales/pipelinePage';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { pipeline }: { pipeline: SalesPipelinePage } = $props();
</script>

<svelte:head>
	<title>Pipeline — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Pipeline</PageTitle>
	{#if pipeline !== null}
		<p class="text-sm text-ink-subtle">
			Every open lead by stage, what it is worth and what happens next, as it stood on {keptDateOf(pipeline.asAt)}. A red edge means the next action was
			overdue or nothing was planned.
		</p>
		<FigureTiles tiles={pipeline.tiles} />
		<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
			{#each pipeline.columns as column (column.stage)}<PipelineColumnView {column} />{/each}
		</div>
		<div class="grid grid-cols-1 gap-3 md:grid-cols-3">
			{#each pipeline.outcomes as outcome (outcome.stage)}<PipelineOutcomeView {outcome} />{/each}
		</div>
	{:else}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the pipeline the portal kept is drawn here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
