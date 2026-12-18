<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import SeenForm from './SeenForm.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { WaitingPanel, WaitingRow } from '$lib/data/waitingOnYou';

	let { panel }: { panel: WaitingPanel } = $props();

	const seenLabel = 'Seen';
	const seenEverythingLabel = 'Seen all of it';
	const seenColumn: RecordsColumn<WaitingRow> = { key: 'seen', label: '' };
	const columns: RecordsColumn<WaitingRow>[] = $derived([
		{ key: 'title', label: 'What' },
		{ key: 'place', label: 'Where' },
		{ key: 'detail', label: 'Detail' },
		...(panel.canMarkSeen ? [seenColumn] : [])
	]);
	const canSeeEverything = $derived(panel.canMarkSeen && panel.count > 1);
</script>

<DashboardPanel title={panel.heading} count={panel.count}>
	<RecordsTable label={panel.heading} {columns} rows={panel.rows} keyOf={(row) => row.key} emptyMessage={panel.emptyMessage} isCardsOnPhone>
		{#snippet cells(row)}
			<RecordsCell kind={row.href === null ? 'text' : 'link'} href={row.href ?? undefined}>{row.title}</RecordsCell>
			<RecordsCell label="Where">{row.place}</RecordsCell>
			<RecordsCell label="Detail">{row.detail}</RecordsCell>
			{#if panel.canMarkSeen}<RecordsCell kind="actions"><SeenForm subjectKey={row.key} label={seenLabel} /></RecordsCell>{/if}
		{/snippet}
	</RecordsTable>
	{#if canSeeEverything}<div class="flex justify-end p-4"><SeenForm subjectKey={null} label={seenEverythingLabel} /></div>{/if}
</DashboardPanel>
