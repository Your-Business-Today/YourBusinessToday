<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { AskedFor } from '$lib/data/phoneLines/weeklyCallReview';

	let { askedFor }: { askedFor: AskedFor[] } = $props();

	const columns = [
		{ key: 'name', label: 'Asked for' },
		{ key: 'calls', label: 'Calls', isFigure: true }
	];
</script>

<RecordsTable label="Who callers asked for" {columns} rows={askedFor} keyOf={(asked) => asked.name} emptyMessage="No caller asked for anyone by name this week.">
	{#snippet cells(asked)}
		<RecordsCell label="Asked for">{asked.name}</RecordsCell>
		<RecordsCell kind="figure" label="Calls">{asked.calls}</RecordsCell>
	{/snippet}
</RecordsTable>
