<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import { clearLabel, kindWords, noOutOfDateMessage, outOfDateTitle, whoseWords } from './renewalsRegisterWords';
	import { renewalStandingLabels } from './renewalStandingWords';
	import type { RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows, refusal = '' }: { rows: RegisterRow[]; refusal?: string } = $props();

	const columns: RecordsColumn<RegisterRow>[] = [
		{ key: 'clear', label: 'Clear' },
		{ key: 'expiresOn', label: 'Expired' },
		{ key: 'title', label: 'What' },
		{ key: 'whose', label: 'Whose' },
		{ key: 'standing', label: 'Why' }
	];
</script>

<DashboardPanel errorMessage={refusal}>
	<form method="POST" action="?/clear">
		<RecordsTable label={outOfDateTitle} {columns} {rows} keyOf={(row) => row.id} emptyMessage={noOutOfDateMessage} isCardsOnPhone>
			{#snippet cells(row)}
				<RecordsCell label="Clear"><input type="checkbox" name="entryIds" value={row.id} checked aria-label={`Clear ${row.title}`} /></RecordsCell>
				<RecordsCell kind="figure" label="Expired">{dayInWords(row.expiresOn)}</RecordsCell>
				<RecordsCell label="What">{row.title} <span class="block text-xs text-ink-subtle">{kindWords(row)}</span></RecordsCell>
				<RecordsCell label="Whose">{whoseWords(row)}</RecordsCell>
				<RecordsCell kind="status" label="Why">{renewalStandingLabels[row.standing]}</RecordsCell>
			{/snippet}
		</RecordsTable>
		{#if rows.length > 0}
			<div class="flex justify-end p-3"><Button type="submit" look="primary">{clearLabel}</Button></div>
		{/if}
	</form>
</DashboardPanel>
