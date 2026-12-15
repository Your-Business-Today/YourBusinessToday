<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { compactMoneyOf } from '$lib/legacyArchives/jbb/finance/profit/profitDisplay';
	import type { ProfitProject } from '$lib/legacyArchives/jbb/finance/profit/profitSelection';

	let { entry }: { entry: ProfitProject } = $props();

	const { project, figures } = $derived(entry);
	const completeShare = $derived(Math.round((figures.percentComplete ?? 0) * 100));
	const isUncertified = $derived(figures.certifiedToDate === 0 && figures.actualCostOfSales > 0);
</script>

<RecordsCell label="Project">
	<a href={archiveHref(`/projects/${project.projectId}/financials`)} class="block font-semibold text-ink hover:underline">
		<span class="font-mono text-xs text-ink-subtle">{project.reference}</span>
		<span class="block">{project.name}</span>
	</a>
	<Badge label={project.stageName} />
	{#if figures.percentComplete !== null}
		<span class="mt-1 block h-1 w-24 rounded-full bg-raised" aria-hidden="true">
			<span class="block h-1 rounded-full bg-positive" style:width={`${Math.min(Math.max(completeShare, 0), 100)}%`}></span>
		</span>
		<span class="block text-xs text-ink-subtle">{completeShare}% complete</span>
	{/if}
	{#if isUncertified}
		<span class="block text-xs text-negative">⚠ No certifications against {compactMoneyOf(figures.actualCostOfSales)} cost</span>
	{/if}
</RecordsCell>
