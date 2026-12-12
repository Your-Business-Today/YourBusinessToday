<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { inPounds, noFigures } from './payWords';
	import { payFigureLabels, type PayFigureName } from '$lib/data/staff/pay/payRules';
	import type { PayLine } from '$lib/data/staff/pay/payFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let {
		lines,
		figures,
		nameOf,
		label
	}: { lines: PayLine[]; figures: readonly PayFigureName[]; nameOf: (line: PayLine) => string; label: string } = $props();

	const columns: RecordsColumn<PayLine>[] = $derived([{ key: 'person', label: 'Who' }, ...figures.map((name) => ({ key: name, label: payFigureLabels[name] }))]);
</script>

<RecordsTable {label} {columns} rows={lines} keyOf={(line) => line.staffMemberId} emptyMessage={noFigures} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Who">{nameOf(line)}</RecordsCell>
		{#each figures as name (name)}
			<RecordsCell kind="figure" label={payFigureLabels[name]}>{inPounds(line[name])}</RecordsCell>
		{/each}
	{/snippet}
</RecordsTable>
