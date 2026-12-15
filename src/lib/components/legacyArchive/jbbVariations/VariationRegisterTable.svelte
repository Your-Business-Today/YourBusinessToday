<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import VariationRequestLink from './VariationRequestLink.svelte';
	import VariationStatusPill from './VariationStatusPill.svelte';
	import { keptDateOf, keptPoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { variationHrefOf, type VariationRow } from '$lib/legacyArchives/jbb/variations/variationRegister';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { variations }: { variations: VariationRow[] } = $props();

	const columns: RecordsColumn<VariationRow>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'title', label: 'Title' },
		{ key: 'request', label: 'Request', isWideOnly: true },
		{ key: 'status', label: 'Status' },
		{ key: 'value', label: 'Value', isFigure: true },
		{ key: 'issued', label: 'Issued', isWideOnly: true },
		{ key: 'approved', label: 'Approved', isWideOnly: true }
	];
	const emptyMessage = 'No variations in this view.';
</script>

<RecordsTable label="Variations" {columns} rows={variations} keyOf={(variation) => variation.variationId} hrefOf={variationHrefOf} {emptyMessage}>
	{#snippet cells(variation)}
		<RecordsCell kind="link" label="Ref"><a href={variationHrefOf(variation)} class="font-mono hover:text-negative">{variation.displayNumber}</a></RecordsCell>
		<RecordsCell label="Title">{variation.title}</RecordsCell>
		<RecordsCell label="Request" isWideOnly><VariationRequestLink request={variation.request} /></RecordsCell>
		<RecordsCell kind="status" label="Status"><VariationStatusPill {variation} /></RecordsCell>
		<RecordsCell kind="figure" label="Value">
			<span class={variation.isRejected ? 'line-through' : ''}>{keptPoundsOf(variation.shownValue)}</span>
		</RecordsCell>
		<RecordsCell label="Issued" isWideOnly>{keptDateOf(variation.issuedAt)}</RecordsCell>
		<RecordsCell label="Approved" isWideOnly>{variation.isApproved ? keptDateOf(variation.approvedAt) : ''}</RecordsCell>
	{/snippet}
</RecordsTable>
