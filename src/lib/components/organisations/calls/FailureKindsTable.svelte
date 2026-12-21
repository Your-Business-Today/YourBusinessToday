<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { FailureKind } from '$lib/data/phoneLines/alerts/callFailureSummary';

	let { kinds }: { kinds: FailureKind[] } = $props();

	const columns = [
		{ key: 'endedReason', label: 'How it failed' },
		{ key: 'count', label: 'Calls', isFigure: true },
		{ key: 'lineCodes', label: 'Lines' },
		{ key: 'lastSeenAt', label: 'Last seen', isWideOnly: true }
	];
</script>

<RecordsTable label="How calls failed" {columns} rows={kinds} keyOf={(kind) => kind.endedReason} emptyMessage="No call failed in these days.">
	{#snippet cells(kind)}
		<RecordsCell label="How it failed"><code class="wrap-anywhere">{kind.endedReason}</code></RecordsCell>
		<RecordsCell kind="figure" label="Calls">{kind.count}</RecordsCell>
		<RecordsCell label="Lines">{kind.lineCodes.join(', ')}</RecordsCell>
		<RecordsCell label="Last seen" isWideOnly>{formatUkDateTime(kind.lastSeenAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
