<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { breachLogTitle, breachStandingTone, breachStandingWords, noBreachesMessage } from './breachLogWords';
	import type { BreachRecord } from '$lib/data/dataBreaches/dataBreach';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { records, organisationId, now }: { records: BreachRecord[]; organisationId: string; now: Date } = $props();

	const breachesHref = $derived(`/organisations/${organisationId}/deadlines/breaches`);
	const columns: RecordsColumn<BreachRecord>[] = [
		{ key: 'foundAt', label: 'Found' },
		{ key: 'whatHappened', label: 'What happened' },
		{ key: 'standing', label: 'Telling the ICO' }
	];
</script>

<RecordsTable label={breachLogTitle} {columns} rows={records} keyOf={(record) => record.id} emptyMessage={noBreachesMessage} isCardsOnPhone>
	{#snippet cells(record)}
		<RecordsCell kind="link" label="Found" href={`${breachesHref}/${record.id}`}>{formatUkDayAndTime(record.foundAt)}</RecordsCell>
		<RecordsCell label="What happened"><span class="line-clamp-2">{record.whatHappened}</span></RecordsCell>
		<RecordsCell kind="status" label="Telling the ICO"><Badge label={breachStandingWords(record, now)} tone={breachStandingTone(record, now)} /></RecordsCell>
	{/snippet}
</RecordsTable>
