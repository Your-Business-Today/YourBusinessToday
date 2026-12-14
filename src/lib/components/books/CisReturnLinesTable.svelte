<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CisReturnLine } from '$lib/data/books/cis/cisReturn';
	import { cisDeductionStatusLabels } from '$lib/data/books/cis/cisRegistrationRules';

	let { lines, hrefOf }: { lines: CisReturnLine[]; hrefOf: (supplierId: string) => string } = $props();

	const emptyMessage = 'A nil return: no subcontractor was paid in this tax month. It is still filed with HMRC, by the date above.';
	const columns: RecordsColumn<CisReturnLine>[] = [
		{ key: 'name', label: 'Subcontractor', sortValue: (line) => line.name },
		{ key: 'utr', label: 'UTR', isWideOnly: true },
		{ key: 'status', label: 'Status', isWideOnly: true },
		{ key: 'gross', label: 'Gross', isFigure: true, sortValue: (line) => line.gross },
		{ key: 'materials', label: 'Materials', isFigure: true },
		{ key: 'deduction', label: 'CIS deducted', isFigure: true, sortValue: (line) => line.deduction }
	];
</script>

<RecordsTable label="Subcontractors paid" {columns} rows={lines} keyOf={(line) => line.supplierId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Subcontractor"><a href={hrefOf(line.supplierId)} class="font-semibold underline">{line.name}</a></RecordsCell>
		{@const registration = line.registration}
		<RecordsCell label="UTR" isWideOnly>{registration?.uniqueTaxpayerReference ?? 'Not kept'}</RecordsCell>
		<RecordsCell label="Status" isWideOnly>{registration ? cisDeductionStatusLabels[registration.deductionStatus] : 'No status'}</RecordsCell>
		<RecordsCell kind="figure" label="Gross">{formatPoundsAndPence(line.gross)}</RecordsCell>
		<RecordsCell kind="figure" label="Materials">{formatPoundsAndPence(line.materials)}</RecordsCell>
		<RecordsCell kind="figure" label="CIS deducted">{formatPoundsAndPence(line.deduction)}</RecordsCell>
	{/snippet}
</RecordsTable>
