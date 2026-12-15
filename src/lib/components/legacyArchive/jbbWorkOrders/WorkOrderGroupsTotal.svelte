<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { totalOfGroups } from '$lib/legacyArchives/jbb/workOrders/workOrderTotals';
	import type { OrderGroup } from '$lib/legacyArchives/jbb/workOrders/workOrderGroups';

	let { groups }: { groups: OrderGroup[] } = $props();

	const { orderCount, committed, paid, remaining, leftToInvoice, isPaidKnown } = $derived(totalOfGroups(groups));
</script>

<RecordsCell>{''}</RecordsCell>
<RecordsCell label="Total">Total</RecordsCell>
<RecordsCell kind="figure" label="Orders">{orderCount}</RecordsCell>
<RecordsCell kind="figure" label="Committed">{poundsOf(committed)}</RecordsCell>
<RecordsCell kind="figure" label="Paid">{isPaidKnown ? poundsOf(paid) : '–'}</RecordsCell>
<RecordsCell kind="figure" label="Remaining">{isPaidKnown ? poundsOf(remaining) : '–'}</RecordsCell>
<RecordsCell kind="figure" label="Left to invoice" tone={leftToInvoice < 0 ? 'negative' : 'plain'}>{poundsOf(leftToInvoice)}</RecordsCell>
