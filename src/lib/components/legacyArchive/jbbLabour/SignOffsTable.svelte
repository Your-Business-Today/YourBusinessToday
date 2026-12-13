<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { LabourSignOff } from '$lib/legacyArchives/jbb/labour/labourSignOffs';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { signOffs }: { signOffs: LabourSignOff[] } = $props();

	const columns: RecordsColumn<LabourSignOff>[] = [
		{ key: 'week', label: 'Week' },
		{ key: 'worker', label: 'Worker' },
		{ key: 'by', label: 'Signed off by', isWideOnly: true },
		{ key: 'at', label: 'When', isWideOnly: true }
	];
</script>

<RecordsTable label="Weeks signed off" {columns} rows={signOffs} keyOf={(signOff) => signOff.key} emptyMessage="No weeks were signed off that month.">
	{#snippet cells(signOff)}
		<RecordsCell label="Week">{signOff.week}</RecordsCell>
		<RecordsCell label="Worker">{signOff.workerName}</RecordsCell>
		<RecordsCell label="Signed off by" isWideOnly>{signOff.signedOffBy}</RecordsCell>
		<RecordsCell label="When" isWideOnly>{signOff.signedOffAt}</RecordsCell>
	{/snippet}
</RecordsTable>
