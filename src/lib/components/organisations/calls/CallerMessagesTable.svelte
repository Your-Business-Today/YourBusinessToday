<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { callerMessageKindLabels } from '$lib/data/phoneLines/receptionist/callerMessageWords';
	import type { CompanyMessage } from '$lib/data/phoneLines/receptionist/companyMessage';

	let { messages, callsHref }: { messages: CompanyMessage[]; callsHref?: string } = $props();

	const columns = [
		{ key: 'takenAt', label: 'When' },
		{ key: 'kind', label: 'What it is' },
		{ key: 'who', label: 'Who rang' },
		{ key: 'message', label: 'Message' },
		{ key: 'landing', label: 'Where it went' }
	];
	const emptyMessage = 'No caller has left a message with the receptionist yet.';
</script>

<RecordsTable label="Messages" {columns} rows={messages} keyOf={(message) => message.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(message)}
		<RecordsCell label="When">
			{#if callsHref !== undefined && message.keptCallId !== null}
				<a href={`${callsHref}/${message.keptCallId}`} class="underline transition hover:text-ink">{formatUkDateTime(message.takenAt)}</a>
			{:else}
				{formatUkDateTime(message.takenAt)}
			{/if}
		</RecordsCell>
		<RecordsCell label="What it is">{message.isUrgent ? 'Urgent. ' : ''}{callerMessageKindLabels[message.kind]}</RecordsCell>
		<RecordsCell label="Who rang">
			<span class="min-w-0 wrap-anywhere">{message.who}{message.callbackNumber === '' ? '' : `, ${message.callbackNumber}`}</span>
		</RecordsCell>
		<RecordsCell label="Message">
			<span class="min-w-0 wrap-anywhere">{message.askedFor === '' ? '' : `For ${message.askedFor}: `}{message.message}</span>
		</RecordsCell>
		<RecordsCell label="Where it went"><span class="min-w-0 wrap-anywhere">{message.landing}</span></RecordsCell>
	{/snippet}
</RecordsTable>
