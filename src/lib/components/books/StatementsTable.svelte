<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
	import type { StatementSummary } from '$lib/data/books/statements/supplierStatement';

	let { statements, hrefOf }: { statements: StatementSummary[]; hrefOf: (statementId: string) => string } = $props();

	const emptyMessage = 'No statement from this supplier is filed yet. File one below, or have your Claude read one in.';
	const columns: RecordsColumn<StatementSummary>[] = [
		{ key: 'statementOn', label: 'As at', sortValue: (statement) => statement.statementOn },
		{ key: 'lines', label: 'Lines', isFigure: true, sortValue: (statement) => statement.lineCount },
		{ key: 'filed', label: 'Filed', isWideOnly: true }
	];
</script>

<RecordsTable label="Statements" {columns} rows={statements} keyOf={(statement) => statement.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(statement)}
		<RecordsCell label="As at"><a href={hrefOf(statement.id)} class="font-semibold underline">{formatBritishDate(statement.statementOn)}</a></RecordsCell>
		<RecordsCell kind="figure" label="Lines">{statement.lineCount}</RecordsCell>
		<RecordsCell label="Filed" isWideOnly>{statement.filedByName}, {formatUkDateTime(statement.filedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
