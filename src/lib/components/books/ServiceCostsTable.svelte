<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { ServiceCostLine } from '$lib/data/books/serviceCosts/serviceCostLines';
	import type { ServiceKey } from '$lib/data/books/serviceCosts/registerServices';
	import Button from '$lib/components/site/Button.svelte';

	type TableProps = { lines: ServiceCostLine[]; emptyMessage: string; onsetpayer: (service: ServiceKey) => void };
	let { lines, emptyMessage, onsetpayer }: TableProps = $props();

	const notSet = 'Not set';
	const wrongCompany = 'Paid by the wrong company';
	const billed = $derived(lines.filter((line) => line.costs.length > 0));
	const columns: RecordsColumn<ServiceCostLine>[] = [
		{ key: 'service', label: 'Service', sortValue: (line) => line.title },
		{ key: 'paidBy', label: 'Paid by', sortValue: (line) => line.paidBy.join(', ') },
		{ key: 'shouldPay', label: 'Should pay', sortValue: (line) => line.shouldPay ?? notSet },
		{ key: 'bills', label: 'Bills', isWideOnly: true },
		{ key: 'total', label: 'Cost', isFigure: true, sortValue: (line) => line.total }
	];
</script>

<RecordsTable label="Service costs" {columns} rows={billed} keyOf={(line) => line.service} {emptyMessage} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Service">
			<span class="font-semibold">{line.title}</span>
			{#if line.isPaidByWrongCompany}<span class="block text-sm font-semibold text-negative">{wrongCompany}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Paid by">{line.paidBy.join(', ')}</RecordsCell>
		<RecordsCell label="Should pay">
			{line.shouldPay ?? notSet}
			<Button onclick={() => onsetpayer(line.service)}>Set who should pay for {line.title}</Button>
		</RecordsCell>
		<RecordsCell label="Bills" isWideOnly>
			{#each line.costs as cost (`${cost.billedOn}${cost.billReference}${cost.payerOrganisationId}`)}
				<span class="block text-sm">{formatBritishDate(cost.billedOn)}, {formatPoundsAndPence(cost.amount)}, {cost.readFrom}</span>
			{/each}
		</RecordsCell>
		<RecordsCell kind="figure" label="Cost">{formatPoundsAndPence(line.total)}</RecordsCell>
	{/snippet}
</RecordsTable>
