<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { DefectRow } from '$lib/legacyArchives/jbb/defects/defectSuppliers';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { defects }: { defects: DefectRow[] } = $props();

	const columns: RecordsColumn<DefectRow>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'location', label: 'Location' },
		{ key: 'description', label: 'Description', isWideOnly: true },
		{ key: 'supplier', label: 'Supplier', isWideOnly: true },
		{ key: 'sent', label: 'Sent', isWideOnly: true },
		{ key: 'raised', label: 'Raised', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
	const emptyMessage = 'No defects on this project.';
</script>

<RecordsTable label="Defects" {columns} rows={defects} keyOf={(defect) => defect.defectId} hrefOf={(defect) => defect.href} {emptyMessage}>
	{#snippet cells(defect)}
		<RecordsCell kind="link" label="Ref"><a href={defect.href} class="font-mono hover:text-negative">{defect.reference}</a></RecordsCell>
		<RecordsCell label="Location">{defect.location}</RecordsCell>
		<RecordsCell label="Description" isWideOnly>{defect.description}</RecordsCell>
		<RecordsCell label="Supplier" isWideOnly>{defect.supplierName}</RecordsCell>
		<RecordsCell label="Sent" isWideOnly>{defect.sentText}</RecordsCell>
		<RecordsCell label="Raised" isWideOnly>{keptDateOf(defect.raisedAt)}</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={defect.statusName} tone={defect.statusTone} /></RecordsCell>
	{/snippet}
</RecordsTable>
