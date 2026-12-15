<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import SavingsFigure from './SavingsFigure.svelte';
	import { automationLevels, type AutomationLevel } from '$lib/data/savings/officeTasks';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import type { OfficeTaskRow } from '$lib/data/savings/savingsScreen';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { tasks, label = 'Their business today and automated' }: { tasks: OfficeTaskRow[]; label?: string } = $props();

	const columns: RecordsColumn<OfficeTaskRow>[] = [
		{ key: 'task', label: 'Task' },
		{ key: 'automated', label: 'Automated' },
		{ key: 'today', label: 'Today, a week', isFigure: true },
		{ key: 'back', label: 'Given back, a week', isFigure: true }
	];

	const levelTones: Record<AutomationLevel, BadgeTone> = { doneBySystem: 'positive', approvedByPerson: 'progress', doneByPerson: 'neutral' };
</script>

<RecordsTable {label} {columns} rows={tasks} keyOf={(task) => task.label} isCardsOnPhone>
	{#snippet cells(task)}
		<RecordsCell kind="link">{task.label}</RecordsCell>
		<RecordsCell kind="status" label="Automated"><Badge label={automationLevels[task.level]} tone={levelTones[task.level]} /></RecordsCell>
		<RecordsCell kind="figure" label="Today, a week">
			{#if task.hoursAWeek !== null}<SavingsFigure figure={task.hoursAWeek} format="hours" />{/if}
		</RecordsCell>
		<RecordsCell kind="figure" label="Given back, a week">
			{#if task.hoursBackAWeek !== null}<SavingsFigure figure={task.hoursBackAWeek} format="hours" />{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
