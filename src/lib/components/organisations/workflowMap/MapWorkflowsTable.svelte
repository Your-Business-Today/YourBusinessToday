<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { stepsListed } from '$lib/data/workflowMap/productAndLoopWords';
	import { standingSentence, workflowWords } from '$lib/data/workflowMap/workflowWords';
	import type { WorkflowOnMap } from '$lib/data/workflowMap/mapWorkflows';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { workflows, emptyMessage = workflowWords.noneNamed }: { workflows: WorkflowOnMap[]; emptyMessage?: string } = $props();

	const columns: RecordsColumn<WorkflowOnMap>[] = [
		{ key: 'workflow', label: workflowWords.workflow, sortValue: ({ workflow }) => workflow.name },
		{ key: 'startedBy', label: workflowWords.startedBy },
		{ key: 'outcome', label: workflowWords.outcome },
		{ key: 'stations', label: workflowWords.stations },
		{ key: 'stands', label: workflowWords.standsToday, sortValue: ({ liveCount }) => liveCount }
	];

	function stationNames({ stations }: WorkflowOnMap): string[] {
		return stations.map((station) => station.name);
	}
</script>

<RecordsTable label={workflowWords.label} {columns} rows={workflows} keyOf={({ workflow }) => workflow.key} isCardsOnPhone {emptyMessage}>
	{#snippet cells(onMap)}
		{@const { workflow } = onMap}
		<RecordsCell>{workflow.name}</RecordsCell>
		<RecordsCell label={workflowWords.startedBy}>{workflow.startedBy}</RecordsCell>
		<RecordsCell label={workflowWords.outcome}>{workflow.outcome}</RecordsCell>
		<RecordsCell label={workflowWords.stations}>{stepsListed(stationNames(onMap), '')}</RecordsCell>
		<RecordsCell label={workflowWords.standsToday}>{standingSentence(onMap)}</RecordsCell>
	{/snippet}
</RecordsTable>
