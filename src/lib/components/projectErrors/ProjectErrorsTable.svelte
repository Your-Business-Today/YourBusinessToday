<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { projectErrorStatuses, projectErrorStatusLabels } from '$lib/data/projectErrors/projectErrorRules';
	import { errorsTitle, nothingReported } from './errorLogWords';
	import { timesLabel, type ProjectError } from '$lib/data/projectErrors/projectError';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { Snippet } from 'svelte';

	let { errors, actions }: { errors: ProjectError[]; actions?: Snippet<[ProjectError]> } = $props();

	const columns: RecordsColumn<ProjectError>[] = [
		{ key: 'error', label: 'Error' },
		{ key: 'times', label: 'Times' },
		{ key: 'firstSeen', label: 'First seen' },
		{ key: 'lastSeen', label: 'Last seen' },
		{ key: 'release', label: 'Release' },
		{ key: 'role', label: 'Signed in as' },
		{ key: 'status', label: 'Status' },
		{ key: 'actions', label: '' }
	];

	const toneOf = (error: ProjectError) => (error.status === projectErrorStatuses.open ? 'negative' : 'positive');
</script>

<RecordsTable label={errorsTitle} {columns} rows={errors} keyOf={(error) => error.id} emptyMessage={nothingReported} isCardsOnPhone>
	{#snippet cells(error)}
		<RecordsCell label="Error">
			<span class="flex flex-col gap-1">
				<span class="font-medium break-words text-ink">{error.whatFailed}</span>
				<span class="text-xs break-all text-ink-subtle">{error.whereFailed}</span>
			</span>
		</RecordsCell>
		<RecordsCell label="Times"><span class="whitespace-nowrap">{timesLabel(error.occurrenceCount)}</span></RecordsCell>
		<RecordsCell label="First seen"><span class="whitespace-nowrap">{formatBritishDateTime(error.firstSeenAt)}</span></RecordsCell>
		<RecordsCell label="Last seen"><span class="whitespace-nowrap">{formatBritishDateTime(error.lastSeenAt)}</span></RecordsCell>
		<RecordsCell label="Release">{error.release}</RecordsCell>
		<RecordsCell label="Signed in as">{error.signedInRole}</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={projectErrorStatusLabels[error.status]} tone={toneOf(error)} /></RecordsCell>
		<RecordsCell kind="actions">{@render actions?.(error)}</RecordsCell>
	{/snippet}
</RecordsTable>
