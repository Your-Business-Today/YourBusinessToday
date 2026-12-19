<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkWeekdayAndTime } from '$lib/data/britishDate';
	import type { ReviewedCall } from '$lib/data/phoneLines/weeklyCallReview';

	let { label, calls, callsHref, emptyMessage }: { label: string; calls: ReviewedCall[]; callsHref: string; emptyMessage: string } = $props();

	const columns = [
		{ key: 'startedAt', label: 'When' },
		{ key: 'lineCode', label: 'Line', isWideOnly: true },
		{ key: 'who', label: 'Who' },
		{ key: 'text', label: 'What it was about' }
	];
</script>

<RecordsTable {label} {columns} rows={calls} keyOf={(call) => call.id} hrefOf={(call) => `${callsHref}/${call.id}`} {emptyMessage} isCardsOnPhone>
	{#snippet cells(call)}
		<RecordsCell label="When">{formatUkWeekdayAndTime(call.startedAt)}</RecordsCell>
		<RecordsCell label="Line" isWideOnly>{call.lineCode}</RecordsCell>
		<RecordsCell label="Who">{call.who}</RecordsCell>
		<RecordsCell label="What it was about"><span class="min-w-0 wrap-anywhere">{call.text}</span></RecordsCell>
	{/snippet}
</RecordsTable>
