<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { VatObligation } from '$lib/data/books/hmrc/vatObligation';

	let { obligations }: { obligations: VatObligation[] } = $props();

	const columns: RecordsColumn<VatObligation>[] = [
		{ key: 'periodStart', label: 'Period' },
		{ key: 'status', label: 'With HMRC' },
		{ key: 'dueOn', label: 'Due' },
		{ key: 'periodKey', label: 'Period key', isWideOnly: true }
	];
	const emptyMessage = 'No obligations have been read from HMRC yet.';
	const standingOf = (obligation: VatObligation) =>
		obligation.receivedOn === null ? 'Open' : `Received ${formatBritishDate(obligation.receivedOn)}`;
</script>

<RecordsTable label="VAT obligations" {columns} rows={obligations} keyOf={(obligation) => obligation.periodKey} {emptyMessage} isCardsOnPhone>
	{#snippet cells(obligation)}
		<RecordsCell label="Period">{formatBritishDate(obligation.periodStart)} to {formatBritishDate(obligation.periodEnd)}</RecordsCell>
		<RecordsCell label="With HMRC">{standingOf(obligation)}</RecordsCell>
		<RecordsCell label="Due">{formatBritishDate(obligation.dueOn)}</RecordsCell>
		<RecordsCell label="Period key" isWideOnly>{obligation.periodKey}</RecordsCell>
	{/snippet}
</RecordsTable>
