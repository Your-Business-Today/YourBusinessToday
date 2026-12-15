<script lang="ts">
	import type { WorkOrdersTab } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';

	let { tab }: { tab: WorkOrdersTab } = $props();

	const { summary } = $derived(tab);
</script>

{#if summary.length > 0}
	<p class="text-sm text-ink-muted">
		{#each summary as part, index (part.text)}
			{#if index > 0}<span aria-hidden="true"> · </span>{/if}
			<span title={part.title}>{part.text}</span>
		{/each}
	</p>
{/if}
