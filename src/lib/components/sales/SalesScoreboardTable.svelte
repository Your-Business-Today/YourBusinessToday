<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { stalledMark, type ScoreboardRow } from '$lib/data/salesScoreboard/scoreboardRows';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows }: { rows: ScoreboardRow[] } = $props();

	const columns: RecordsColumn<ScoreboardRow>[] = [
		{ key: 'step', label: 'Step' },
		{ key: 'week', label: 'Last week' },
		{ key: 'toDate', label: 'To date' },
		{ key: 'owner', label: 'Owner' },
		{ key: 'standing', label: '' }
	];
</script>

<RecordsTable label="Sales scoreboard" {columns} {rows} keyOf={(row) => row.label} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell kind="link">{row.label}</RecordsCell>
		<RecordsCell kind="figure" label="Last week">{row.week}</RecordsCell>
		<RecordsCell kind="figure" label="To date">{row.toDate}</RecordsCell>
		<RecordsCell label="Owner">{row.owner}</RecordsCell>
		<RecordsCell kind="status" tone={row.isStalled ? 'negative' : 'plain'}>{row.isStalled ? stalledMark : ''}</RecordsCell>
	{/snippet}
</RecordsTable>
