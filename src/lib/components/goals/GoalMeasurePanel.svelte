<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import { goalMapOriginLink } from './goalMapOrigin';
	import type { ConfirmedMapVersion } from '$lib/server/workflowMap/readConfirmedMapVersions';
	import type { Goal } from '$lib/server/goals/goalRecord';
	import type { MapWorkflow } from '$lib/data/workflowMap/workflowMap';

	type MeasureParts = { goal: Goal; mapOrigin?: ConfirmedMapVersion | null; workflow?: MapWorkflow | null };

	let { goal, mapOrigin = null, workflow = null }: MeasureParts = $props();

	const origin = $derived(mapOrigin === null ? null : goalMapOriginLink(mapOrigin, workflow));
</script>

<DashboardPanel title="Measure">
	<div class="flex flex-col gap-2 px-4 py-3">
		{#if goal.measure === ''}
			<p class="text-sm text-ink-subtle">No measure written yet — how will we know it is met?</p>
		{:else}
			<ProseText text={goal.measure} class="text-sm text-ink-muted" />
		{/if}
		{#if origin !== null}
			<a href={origin.href} class="text-xs text-ink-subtle transition hover:text-action">{origin.label}</a>
		{/if}
	</div>
</DashboardPanel>
