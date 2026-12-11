<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { PayRun } from '$lib/data/books/payRuns/payRun';
	import { drawnUpRun, payRunStatusLabels, type PayRunStatus } from '$lib/data/books/payRuns/payRunRules';
	import { booksPayRunPathOf } from '$lib/data/books/page/booksPaths';
	import BooksPressButton from './BooksPressButton.svelte';

	let { runs, organisationId }: { runs: PayRun[]; organisationId: string } = $props();

	const emptyMessage = 'No pay run is drawn up yet. Choose a day above and tick the payees to pay.';
	const statusTones: Record<PayRunStatus, BadgeTone> = { drawn_up: 'progress', withdrawn: 'neutral', approved: 'positive' };
	const payeesOf = (run: PayRun) => [...new Set(run.bills.map((bill) => bill.payee))].join(', ');
	const columns: RecordsColumn<PayRun>[] = [
		{ key: 'payOn', label: 'Pays on', sortValue: (run) => run.payOn },
		{ key: 'payees', label: 'Payees', isWideOnly: true },
		{ key: 'total', label: 'Total', isFigure: true, sortValue: (run) => run.total },
		{ key: 'status', label: 'Stands', sortValue: (run) => run.status },
		{ key: 'drawnUp', label: 'Drawn up', isWideOnly: true },
		{ key: 'withdraw', label: 'Withdraw' }
	];
</script>

<RecordsTable label="Pay runs" {columns} rows={runs} keyOf={(run) => run.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(run)}
		<RecordsCell label="Pays on"><a href={booksPayRunPathOf(organisationId, run.id)} class="font-semibold underline">{formatBritishDate(run.payOn)}</a></RecordsCell>
		<RecordsCell label="Payees" isWideOnly>{payeesOf(run)}</RecordsCell>
		<RecordsCell kind="figure" label="Total">{formatPoundsAndPence(run.total)}</RecordsCell>
		<RecordsCell kind="status" label="Stands"><Badge label={payRunStatusLabels[run.status]} tone={statusTones[run.status]} hasDot /></RecordsCell>
		<RecordsCell label="Drawn up" isWideOnly>{run.drawnUpByName}, {formatUkDateTime(run.drawnUpAt)}</RecordsCell>
		<RecordsCell label="Withdraw">
			{#if run.status === drawnUpRun}
				<BooksPressButton action="?/withdrawPayRun" fields={{ payRunId: run.id }} savingLabel="Withdrawing…">Withdraw</BooksPressButton>
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
