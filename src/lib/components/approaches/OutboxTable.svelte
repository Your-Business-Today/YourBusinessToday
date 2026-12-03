<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { outboxStandingBadges } from './outboxStandingBadges';
	import type { OutboxEntry } from '$lib/data/approaches/outboxEntry';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { entries }: { entries: OutboxEntry[] } = $props();

	const neverSent = '';

	const columns: RecordsColumn<OutboxEntry>[] = [
		{ key: 'sent', label: 'Sent', sortValue: (entry) => entry.sentAt ?? neverSent },
		{ key: 'firm', label: 'Firm', sortValue: (entry) => entry.firmName },
		{ key: 'to', label: 'To', isWideOnly: true },
		{ key: 'subject', label: 'Subject' },
		{ key: 'standing', label: 'Where it stands', sortValue: (entry) => entry.standing }
	];

	function leadHrefOf(entry: OutboxEntry): string | undefined {
		return entry.clientId === null ? undefined : `/leads/${entry.clientId}`;
	}
</script>

<RecordsTable label="Approach emails sent" {columns} rows={entries} keyOf={(entry) => entry.id} isCardsOnPhone emptyMessage="No approach email has been sent yet.">
	{#snippet cells(entry)}
		{@const badge = outboxStandingBadges[entry.standing]}
		<RecordsCell label="Sent">{entry.sentAt === null ? 'Not sent' : formatUkDateTime(entry.sentAt)}</RecordsCell>
		<RecordsCell label="Firm" kind="link" href={leadHrefOf(entry)}>{entry.firmName}</RecordsCell>
		<RecordsCell label="To" isWideOnly>{entry.toEmail}</RecordsCell>
		<RecordsCell label="Subject">
			<details>
				<summary class="cursor-pointer text-chalk">{entry.subject}</summary>
				<p class="mt-2 text-sm whitespace-pre-line text-chalk/80">{entry.body}</p>
			</details>
		</RecordsCell>
		<RecordsCell label="Where it stands" kind="status"><Badge label={badge.label} tone={badge.tone} /></RecordsCell>
	{/snippet}
</RecordsTable>
