<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { roundedToPence } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { leftToInvoiceTitle } from '$lib/legacyArchives/jbb/workOrders/workOrderSummary';
	import type { OrderGroup } from '$lib/legacyArchives/jbb/workOrders/workOrderGroups';

	let { group, nameLabel, isOpen, onToggle }: { group: OrderGroup; nameLabel: string; isOpen: boolean; onToggle: () => void } = $props();

	const { code, name, isInMaster, orderCount, committed, knownCommitted, paid, invoiced, isPaidKnown } = $derived(group);
	const leftToInvoice = $derived(roundedToPence(committed - invoiced));
	const leftTone = $derived(leftToInvoice < 0 ? 'negative' : 'plain');
</script>

<RecordsCell label="Code">
	<button type="button" class="flex items-center gap-2 font-mono text-ink" aria-expanded={isOpen} onclick={onToggle}>
		<span aria-hidden="true">{isOpen ? '▾' : '▸'}</span>{code || '—'}
	</button>
</RecordsCell>
<RecordsCell label={nameLabel}><span class={isInMaster ? 'text-ink' : 'italic'}>{name}</span></RecordsCell>
<RecordsCell kind="figure" label="Orders">{orderCount}</RecordsCell>
<RecordsCell kind="figure" label="Committed">{poundsOf(committed)}</RecordsCell>
<RecordsCell kind="figure" label="Paid">{isPaidKnown ? poundsOf(paid) : '–'}</RecordsCell>
<RecordsCell kind="figure" label="Remaining">{isPaidKnown ? poundsOf(roundedToPence(knownCommitted - paid)) : '–'}</RecordsCell>
<RecordsCell kind="figure" label="Left to invoice" tone={leftTone}>
	<span class={leftToInvoice === 0 ? 'text-ink-subtle' : ''} title={leftToInvoiceTitle}>{poundsOf(leftToInvoice)}</span>
</RecordsCell>
