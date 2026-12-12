<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { engagementInWords, historyPanelTitle, serviceInWords, workingPatternInWords } from './staffWords';
	import type { StaffRecordVersion } from '$lib/data/staff/staffDetails';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { history }: { history: StaffRecordVersion[] } = $props();

	const columns: RecordsColumn<StaffRecordVersion>[] = [
		{ key: 'saved', label: 'Saved' },
		{ key: 'by', label: 'By' },
		{ key: 'record', label: 'The record then' }
	];
</script>

<DashboardPanel title={historyPanelTitle} count={history.length}>
	<RecordsTable label={historyPanelTitle} {columns} rows={history} keyOf={(version) => version.savedAt} emptyMessage="" isCardsOnPhone>
		{#snippet cells(version)}
			<RecordsCell kind="figure" label="Saved">{formatUkDateTime(version.savedAt)}</RecordsCell>
			<RecordsCell label="By">{version.savedByName}</RecordsCell>
			<RecordsCell label="The record then">
				{version.fullName}, {version.jobTitle} ({engagementInWords(version)}). {serviceInWords(version)}. {workingPatternInWords(version)}.
			</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
