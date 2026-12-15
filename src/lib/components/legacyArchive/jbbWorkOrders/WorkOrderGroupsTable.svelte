<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { OrderGroup } from '$lib/legacyArchives/jbb/workOrders/workOrderGroups';
	import type { WorkOrdersTab } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
	import WorkOrderGroupCells from './WorkOrderGroupCells.svelte';
	import WorkOrderGroupsTotal from './WorkOrderGroupsTotal.svelte';
	import WorkOrderLinesTable from './WorkOrderLinesTable.svelte';

	let { projectId, tab }: { projectId: string; tab: WorkOrdersTab } = $props();

	const { groups, grouping, emptyMessage } = $derived(tab);
	const nameLabel = $derived(grouping === 'supplier' ? 'Supplier' : 'Cost centre');
	const columns: RecordsColumn<OrderGroup>[] = $derived([
		{ key: 'code', label: 'Code' },
		{ key: 'name', label: nameLabel },
		{ key: 'orders', label: 'Orders', isFigure: true },
		{ key: 'committed', label: 'Committed', isFigure: true },
		{ key: 'paid', label: 'Paid', isFigure: true },
		{ key: 'remaining', label: 'Remaining', isFigure: true },
		{ key: 'leftToInvoice', label: 'Left to invoice', isFigure: true }
	]);
	const openKeys = new SvelteSet<string>();

	function toggle(key: string) {
		if (openKeys.has(key)) {
			openKeys.delete(key);
			return;
		}
		openKeys.add(key);
	}
</script>

<RecordsTable label={nameLabel} {columns} rows={groups} keyOf={(group) => group.key} isCardsOnPhone {emptyMessage}>
	{#snippet cells(group)}
		<WorkOrderGroupCells {group} {nameLabel} isOpen={openKeys.has(group.key)} onToggle={() => toggle(group.key)} />
	{/snippet}
	{#snippet subRows(group)}
		{#if openKeys.has(group.key)}
			<tr class="bg-page">
				<td colspan={columns.length} class="px-2 py-2 md:px-6"><WorkOrderLinesTable {projectId} {tab} rows={group.rows} /></td>
			</tr>
		{/if}
	{/snippet}
	{#snippet totals()}
		<WorkOrderGroupsTotal {groups} />
	{/snippet}
</RecordsTable>
