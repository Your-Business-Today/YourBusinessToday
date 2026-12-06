<script lang="ts">
	import { appMockupOrders } from '$lib/data/home/appMockup';
</script>

<div class="flex flex-col gap-1 rounded-md border border-line bg-surface p-2">
	<p class="text-[0.42rem] font-medium text-ink-muted">{appMockupOrders.title}</p>
	<div class="grid grid-cols-4 gap-x-2 text-[0.36rem] text-ink-faint">
		{#each appMockupOrders.columns as column (column)}
			<span>{column}</span>
		{/each}
	</div>
	{#each appMockupOrders.rows as row (row.order)}
		<div class="grid grid-cols-4 gap-x-2 border-t border-line pt-1 text-[0.38rem] text-ink-muted">
			<span class="text-ink">{row.customer}</span>
			<span>{row.order}</span>
			<span>{row.value}</span>
			<span>{row.status}</span>
		</div>
	{/each}
</div>
