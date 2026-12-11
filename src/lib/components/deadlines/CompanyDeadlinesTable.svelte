<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import { noDeadlinesMessage, ruleCheckedWords, standingOf } from './companyDeadlinesWords';
	import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { deadlines }: { deadlines: CompanyDeadline[] } = $props();

	const columns: RecordsColumn<CompanyDeadline>[] = [
		{ key: 'dueOn', label: 'Due' },
		{ key: 'title', label: 'What' },
		{ key: 'standing', label: 'From' },
		{ key: 'rule', label: 'Rule' }
	];
</script>

<RecordsTable label="Filing and payment deadlines" {columns} rows={deadlines} keyOf={(deadline) => deadline.key} emptyMessage={noDeadlinesMessage} isCardsOnPhone>
	{#snippet cells(deadline)}
		<RecordsCell kind="figure" label="Due" tone={deadline.isOverdue ? 'negative' : 'plain'}>{dayInWords(deadline.dueOn)}</RecordsCell>
		<RecordsCell label="What">
			<span class="font-medium text-ink">{deadline.title}</span>
			<span class="block text-xs text-ink-subtle">{deadline.detail}</span>
		</RecordsCell>
		<RecordsCell kind="status" label="From" tone={deadline.isOverdue ? 'negative' : 'plain'}>{standingOf(deadline)}</RecordsCell>
		<RecordsCell kind="link" label="Rule" href={deadline.sourceUrl}>{ruleCheckedWords(deadline)}</RecordsCell>
	{/snippet}
</RecordsTable>
