<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { supersededTextOf, type ArchivedManualVersion } from '$lib/legacyArchives/jbb/manual/manualVersions';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { versions }: { versions: ArchivedManualVersion[] } = $props();

	const columns: RecordsColumn<ArchivedManualVersion>[] = [
		{ key: 'version', label: 'Version' },
		{ key: 'title', label: 'Title' },
		{ key: 'approved', label: 'Approved' },
		{ key: 'by', label: 'By', isWideOnly: true },
		{ key: 'superseded', label: 'Superseded' },
		{ key: 'read', label: 'Read by', isFigure: true },
		{ key: 'summary', label: 'Change summary', isWideOnly: true }
	];
</script>

<RecordsTable label="Approved versions" {columns} rows={versions} keyOf={(version) => version.versionId} emptyMessage="Nothing approved yet." isDense>
	{#snippet cells(version)}
		<RecordsCell label="Version">v{version.version}</RecordsCell>
		<RecordsCell label="Title">{version.title}</RecordsCell>
		<RecordsCell label="Approved">{keptDateOf(version.approvedAt)}</RecordsCell>
		<RecordsCell label="By" isWideOnly>{version.approvedByEmail}</RecordsCell>
		<RecordsCell label="Superseded">{supersededTextOf(version)}</RecordsCell>
		<RecordsCell kind="figure" label="Read by">{version.acknowledgedCount}</RecordsCell>
		<RecordsCell label="Change summary" isWideOnly><span class="whitespace-pre-line">{version.changeSummary}</span></RecordsCell>
	{/snippet}
</RecordsTable>
