<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { RegisterQuote } from '$lib/data/quotes/registerQuote';
	import { quoteStandingWords } from '$lib/data/quotes/quoteStanding';
	import { quotePathOf } from './quotePaths';

	let { quotes, organisationId }: { quotes: RegisterQuote[]; organisationId: string } = $props();

	const columns: RecordsColumn<RegisterQuote>[] = [
		{ key: 'company', label: 'Company' },
		{ key: 'quote', label: 'Latest quote' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'filed', label: 'Filed' },
		{ key: 'actions', label: '' }
	];
	const latestWords = ({ latest }: RegisterQuote) => (latest === null ? 'No quote yet' : `Version ${latest.version}: ${latest.title}`);
	const standingWords = ({ latest }: RegisterQuote) => (latest === null ? '' : quoteStandingWords[latest.standing]);
	const filedWords = ({ latest }: RegisterQuote) => (latest === null ? '' : formatBritishDate(latest.filedAt));
	const emptyMessage = 'No companies are on the register yet. Add a lead in Sales, then write its quote here.';
</script>

<RecordsTable label="Quotes, by company" {columns} rows={quotes} keyOf={(row) => row.clientId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell label="Company"><span class="font-medium text-ink">{row.clientName}</span></RecordsCell>
		<RecordsCell label="Latest quote">{latestWords(row)}</RecordsCell>
		<RecordsCell label="Standing">{standingWords(row)}</RecordsCell>
		<RecordsCell label="Filed">{filedWords(row)}</RecordsCell>
		<RecordsCell kind="actions">
			<a href={quotePathOf(organisationId, row.clientId)} class="hover:underline">{row.latest === null ? 'Write one' : 'Open'}</a>
		</RecordsCell>
	{/snippet}
</RecordsTable>
