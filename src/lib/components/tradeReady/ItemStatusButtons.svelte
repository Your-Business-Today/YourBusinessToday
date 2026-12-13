<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { itemStatuses, type ChecklistItemId } from '$lib/data/tradeReady/checklistItemTypes';

	let { itemId }: { itemId: ChecklistItemId } = $props();

	const context = tradeReady();
	const { checklist } = $derived(context.wording);
	const { device } = context;
	const statusOrder = Object.values(itemStatuses);
	const buttonClasses = `min-h-11 rounded border border-line px-3 text-sm font-semibold transition hover:border-line-strong
		aria-pressed:border-action aria-pressed:bg-information-ground`;
</script>

<div class="flex flex-wrap gap-1" role="group" aria-label={checklist.statusLabel}>
	{#each statusOrder as status (status)}
		<button type="button" class={buttonClasses} data-status={status} aria-pressed={device.statuses[itemId] === status} onclick={() => device.markItem(itemId, status)}>
			{checklist.statuses[status]}
		</button>
	{/each}
</div>
