<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedWorkstationAction } from '$lib/legacyArchives/jbb/forms/archivedWorkstationAction';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { actions }: { actions: ArchivedWorkstationAction[] } = $props();

	const columns: RecordsColumn<ArchivedWorkstationAction>[] = [
		{ key: 'who', label: 'Who' },
		{ key: 'workstation', label: 'Workstation', isWideOnly: true },
		{ key: 'action', label: 'To sort out' },
		{ key: 'raised', label: 'Raised', isWideOnly: true },
		{ key: 'standing', label: 'Standing' },
		{ key: 'done', label: 'What was done', isWideOnly: true }
	];
	const assessmentHrefOf = ({ submissionId }: ArchivedWorkstationAction) => archiveHref(`/forms/received/${submissionId}`);
</script>

<RecordsTable label="Workstation actions" {columns} rows={actions} keyOf={(action) => action.actionId} emptyMessage="Nothing to sort out.">
	{#snippet cells(action)}
		{@const { standing } = action}
		<RecordsCell label="Who">
			{action.personName}
			<a href={assessmentHrefOf(action)} class="block text-xs underline">The assessment</a>
		</RecordsCell>
		<RecordsCell label="Workstation" isWideOnly>{action.workstation}</RecordsCell>
		<RecordsCell label="To sort out">{action.action}</RecordsCell>
		<RecordsCell label="Raised" isWideOnly>{keptDateOf(action.raisedOn)}</RecordsCell>
		<RecordsCell label="Standing"><Badge label={standing.label} tone={standing.tone} /></RecordsCell>
		<RecordsCell label="What was done" isWideOnly>
			{action.note}<span class="block text-xs text-ink-subtle">{action.resolvedByEmail}</span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
