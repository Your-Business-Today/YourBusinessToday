<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { describeFit, type ProspectSummary } from '$lib/data/prospectSummary/prospectSummary';

	let { summary }: { summary: ProspectSummary } = $props();
</script>

<p class="flex items-baseline gap-3 px-6 pt-2 text-sm text-chalk">
	<Badge label={describeFit(summary.fit)} tone="positive" />
	<span class="min-w-0">{summary.fitReason}</span>
</p>
