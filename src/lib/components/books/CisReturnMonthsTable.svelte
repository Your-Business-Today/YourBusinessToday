<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CisReturnMonth } from '$lib/data/books/cis/cisReturnMonths';
	import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';

	let { months, hrefOf }: { months: CisReturnMonth[]; hrefOf: (taxMonth: string) => string } = $props();

	const emptyMessage = 'No tax month to show yet. Keep a subcontractor’s CIS status on its supplier page to begin.';
	const columns: RecordsColumn<CisReturnMonth>[] = [
		{ key: 'taxMonth', label: 'Tax month', sortValue: (month) => month.taxMonth },
		{ key: 'paid', label: 'Subcontractors paid', isFigure: true, sortValue: (month) => month.subcontractorCount },
		{ key: 'deduction', label: 'CIS deducted', isFigure: true, sortValue: (month) => month.deduction },
		{ key: 'standing', label: 'Return' }
	];

	function returnStandingOf(month: CisReturnMonth): string {
		if (month.filed) return 'Marked filed';
		return month.subcontractorCount === 0 ? 'Nil, not filed' : 'Not filed';
	}
</script>

<RecordsTable label="CIS returns" {columns} rows={months} keyOf={(month) => month.taxMonth} {emptyMessage} isCardsOnPhone>
	{#snippet cells(month)}
		<RecordsCell label="Tax month"><a href={hrefOf(month.taxMonth)} class="font-semibold underline">{describeTaxMonth(month.taxMonth)}</a></RecordsCell>
		<RecordsCell kind="figure" label="Subcontractors paid">{month.subcontractorCount}</RecordsCell>
		<RecordsCell kind="figure" label="CIS deducted">{formatPoundsAndPence(month.deduction)}</RecordsCell>
		<RecordsCell label="Return">{returnStandingOf(month)}</RecordsCell>
	{/snippet}
</RecordsTable>
