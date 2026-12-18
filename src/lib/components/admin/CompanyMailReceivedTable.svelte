<script lang="ts">
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { CompanyMailReceived } from '$lib/data/companyMail/companyMailReceived';

	let { received }: { received: CompanyMailReceived[] } = $props();

	const heldWords = 'Held: no company holds this handle';
	const columns: RecordsColumn<CompanyMailReceived>[] = [
		{ key: 'receivedAt', label: 'Received', sortValue: (mail) => mail.receivedAt },
		{ key: 'address', label: 'To' },
		{ key: 'company', label: 'Company' },
		{ key: 'from', label: 'From and subject', isWideOnly: true }
	];
</script>

<RecordsTable label="Company mail received" {columns} rows={received} keyOf={(mail) => mail.id} emptyMessage="No mail has been received at a company address yet." isCardsOnPhone>
	{#snippet cells(mail)}
		<RecordsCell label="Received">{formatUkDateTime(mail.receivedAt)}</RecordsCell>
		<RecordsCell label="To"><span class="min-w-0 wrap-anywhere">{mail.address}</span></RecordsCell>
		<RecordsCell label="Company">{mail.organisationName ?? heldWords}</RecordsCell>
		<RecordsCell label="From and subject" isWideOnly>
			{#if mail.fromEmail !== null}
				<span class="min-w-0 wrap-anywhere">{mail.fromEmail}</span><br /><span class="text-xs text-ink-subtle">{mail.subject}</span>
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
