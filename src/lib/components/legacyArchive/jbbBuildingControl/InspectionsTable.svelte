<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { BuildingControlPage } from '$lib/server/legacyArchives/jbb/buildingControl/buildingControlPage';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type InspectionRow = BuildingControlPage['inspections'][number];

	let { inspections }: { inspections: InspectionRow[] } = $props();

	const columns: RecordsColumn<InspectionRow>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'stage', label: 'Stage' },
		{ key: 'status', label: 'Status' },
		{ key: 'booked', label: 'Booked for', isWideOnly: true },
		{ key: 'inspected', label: 'Inspected', isWideOnly: true },
		{ key: 'files', label: 'Files', isWideOnly: true }
	];
	const emptyMessage = 'No inspection stages yet — add the stages this build will be signed off in.';
</script>

<RecordsTable label="Inspection stages" {columns} rows={inspections} keyOf={(inspection) => inspection.inspectionId} hrefOf={(inspection) => inspection.href} {emptyMessage}>
	{#snippet cells(inspection)}
		<RecordsCell kind="link" label="Ref"><a href={inspection.href} class="font-mono hover:text-negative">{inspection.reference}</a></RecordsCell>
		<RecordsCell label="Stage">{inspection.stageName}</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={inspection.statusName} tone={inspection.statusTone} /></RecordsCell>
		<RecordsCell label="Booked for" isWideOnly>{keptDateOf(inspection.bookedFor)}</RecordsCell>
		<RecordsCell label="Inspected" isWideOnly>{keptDateOf(inspection.inspectedAt)}</RecordsCell>
		<RecordsCell label="Files" isWideOnly>{inspection.filesText}</RecordsCell>
	{/snippet}
</RecordsTable>
