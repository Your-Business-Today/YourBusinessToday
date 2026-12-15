<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptOrDash, movedAtOf, type ReconciliationMove } from '$lib/legacyArchives/jbb/finance/reconciliationMoves';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { moves }: { moves: ReconciliationMove[] } = $props();

	const columns: RecordsColumn<ReconciliationMove>[] = [
		{ key: 'when', label: 'When' },
		{ key: 'movedBy', label: 'Moved by', isWideOnly: true },
		{ key: 'line', label: 'Line' },
		{ key: 'move', label: 'Move' }
	];
</script>

<RecordsTable label="Cost centre moves" {columns} rows={moves} keyOf={(move) => move.moveId} emptyMessage="No cost centre moves recorded.">
	{#snippet cells(move)}
		<RecordsCell label="When">{movedAtOf(move)}</RecordsCell>
		<RecordsCell label="Moved by" isWideOnly>{keptOrDash(move.movedBy)}</RecordsCell>
		<RecordsCell label="Line"><span class="font-mono text-xs">{keptOrDash(move.line)}</span></RecordsCell>
		<RecordsCell label="Move">{move.move}</RecordsCell>
	{/snippet}
</RecordsTable>
