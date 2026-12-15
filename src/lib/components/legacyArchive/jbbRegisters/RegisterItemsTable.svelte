<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedRegisterItem, DueStanding } from '$lib/legacyArchives/jbb/registers/registerItems';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { RegisterKind } from '$lib/legacyArchives/jbb/registers/registerKinds';

	let { items, kind }: { items: ArchivedRegisterItem[]; kind: RegisterKind } = $props();

	const columns: RecordsColumn<ArchivedRegisterItem>[] = $derived([
		{ key: 'name', label: 'Name' },
		{ key: 'counterparty', label: kind.counterparty },
		{ key: 'reference', label: kind.reference, isWideOnly: true },
		{ key: 'cost', label: 'Cost', isFigure: true },
		{ key: 'cycle', label: 'Cycle', isWideOnly: true },
		{ key: 'keyDate', label: kind.keyDate },
		{ key: 'secondaryDate', label: kind.secondaryDate, isWideOnly: true }
	]);
</script>

{#snippet due(standing: DueStanding)}
	<span class={standing.isFlagged ? 'font-semibold text-negative' : ''}>{standing.text}</span>
{/snippet}

<RecordsTable label={kind.label} {columns} rows={items} keyOf={(item) => item.itemId} isCardsOnPhone emptyMessage="Nothing on this register.">
	{#snippet cells(item)}
		<RecordsCell label="Name">{item.name}</RecordsCell>
		<RecordsCell label={kind.counterparty}>{keptTextOf(item.counterparty)}</RecordsCell>
		<RecordsCell label={kind.reference} isWideOnly>{keptTextOf(item.reference)}</RecordsCell>
		<RecordsCell kind="figure" label="Cost">{item.costText}</RecordsCell>
		<RecordsCell label="Cycle" isWideOnly>{keptTextOf(item.billingCycle)}</RecordsCell>
		<RecordsCell label={kind.keyDate}>{@render due(item.keyDate)}</RecordsCell>
		<RecordsCell label={kind.secondaryDate} isWideOnly>{@render due(item.secondaryDate)}</RecordsCell>
	{/snippet}
</RecordsTable>
