<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { FiledEmail } from '$lib/legacyArchives/jbb/communications/filedEmails';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { emails, emptyMessage }: { emails: FiledEmail[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<FiledEmail>[] = [
		{ key: 'when', label: 'When' },
		{ key: 'what', label: 'What' },
		{ key: 'pathway', label: 'Pathway', isWideOnly: true },
		{ key: 'records', label: 'Records' },
		{ key: 'by', label: 'By', isWideOnly: true },
		{ key: 'detail', label: 'Detail', isWideOnly: true }
	];
</script>

<RecordsTable label="Communications" {columns} rows={emails} keyOf={(email) => email.messageKey} isCardsOnPhone {emptyMessage}>
	{#snippet cells(email)}
		<RecordsCell label="When">{email.moment}</RecordsCell>
		<RecordsCell label="What">{email.eventLabel}</RecordsCell>
		<RecordsCell label="Pathway" isWideOnly>{#if email.pathway !== ''}<Badge label={email.pathway} />{:else}—{/if}</RecordsCell>
		<RecordsCell label="Records">
			{#each email.records as record (record.reference)}
				{#if record.href !== null}
					<a href={record.href} class="mr-2 font-mono text-xs underline underline-offset-2">{record.reference}</a>
				{:else}
					<span class="mr-2 font-mono text-xs">{record.reference}</span>
				{/if}
			{:else}—{/each}
		</RecordsCell>
		<RecordsCell label="By" isWideOnly>{keptTextOf(email.actor)}</RecordsCell>
		<RecordsCell label="Detail" isWideOnly>{email.detail}</RecordsCell>
	{/snippet}
</RecordsTable>
