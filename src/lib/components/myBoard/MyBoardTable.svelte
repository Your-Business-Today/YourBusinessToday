<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { boardStandingLabels, boardStandingTones, myBoardLabel, type BoardLine } from '$lib/data/boardStanding';

	let { lines }: { lines: BoardLine[] } = $props();

	const columns = [
		{ key: 'name', label: 'Project' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'waitsOn', label: 'Waits on' },
		{ key: 'nextStep', label: 'Next step', isWideOnly: true }
	];
	const nothingSaid = '—';
	const emptyMessage = 'Nothing on your board yet. Start a project from Projects, or ask to be added to one.';
	const said = (words: string) => (words === '' ? nothingSaid : words);
</script>

<RecordsTable label={myBoardLabel} {columns} rows={lines} keyOf={(line) => `${line.kind}-${line.id}`} hrefOf={(line) => line.href} {emptyMessage} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Project">
			<div class="flex flex-col">
				<a href={line.href} class="font-medium text-ink hover:underline">{line.name}</a>
				{#if line.companyName !== ''}
					<span class="text-xs text-ink-subtle">{line.companyName}</span>
				{/if}
				{#if line.warning !== ''}
					<span class="text-xs text-caution">⚠ {line.warning}</span>
				{/if}
			</div>
		</RecordsCell>
		<RecordsCell label="Standing"><Badge label={boardStandingLabels[line.standing]} tone={boardStandingTones[line.standing]} /></RecordsCell>
		<RecordsCell label="Waits on">{said(line.waitsOn)}</RecordsCell>
		<RecordsCell label="Next step" isWideOnly>{said(line.nextStep)}</RecordsCell>
	{/snippet}
</RecordsTable>
