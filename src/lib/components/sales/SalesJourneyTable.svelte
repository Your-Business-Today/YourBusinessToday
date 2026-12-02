<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { countAtStep, numberedStepTitle, startingStepOf, type SalesJourneyCounts, type SalesJourneyStep } from '$lib/data/salesJourney';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { steps, counts }: { steps: SalesJourneyStep[]; counts: SalesJourneyCounts } = $props();

	const startHereLabel = 'Start here';
	const startingStep = $derived(startingStepOf(counts));

	const columns: RecordsColumn<SalesJourneyStep>[] = [
		{ key: 'step', label: 'Step' },
		{ key: 'count', label: 'Count', isFigure: true },
		{ key: 'purpose', label: 'What it holds', isWideOnly: true },
		{ key: 'start', label: 'Where to start' }
	];
</script>

<RecordsTable label="The sales journey" {columns} rows={steps} keyOf={(step) => step.href} hrefOf={(step) => step.href}>
	{#snippet cells(step)}
		<RecordsCell kind="link" href={step.href}>{numberedStepTitle(step)}</RecordsCell>
		<RecordsCell kind="figure" label="Count">{countAtStep(step, counts)}</RecordsCell>
		<RecordsCell isWideOnly>{step.purpose}</RecordsCell>
		<RecordsCell kind="status" label="Where to start">
			{#if step === startingStep}
				<Badge label={startHereLabel} tone="warning" hasDot />
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
