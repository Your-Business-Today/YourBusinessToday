<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ProgrammePushBar from './ProgrammePushBar.svelte';
	import ProgrammeTodayLine from './ProgrammeTodayLine.svelte';
	import { asPercent, barStyleOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import { ganttLaneClasses, ganttRowClasses } from './ganttStyles';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ProgrammeTaskRow } from '$lib/legacyArchives/jbb/programme/programmeTaskRows';

	let { ruler, row }: { ruler: ProgrammeRuler; row: ProgrammeTaskRow } = $props();

	const { task, slipDays, pushes, dependencies, baselined } = $derived(row);

	const hasSlipped = $derived(slipDays > 0);
	const barLook = $derived(hasSlipped ? 'bg-negative/80' : 'bg-positive/80');
	const wholeProgress = $derived(Math.trunc(task.progressPercent));
	const barTitle = $derived(`${task.title}: ${keptDateOf(task.plannedStart)} – ${keptDateOf(task.plannedEnd)} (${wholeProgress}% complete)`);
</script>

<div class={ganttRowClasses}>
	<div class="py-1.5 pr-3">
		<div class="flex items-center gap-1.5">
			<span class="truncate text-sm text-ink" title={task.title}>{task.title}</span>
			{#if hasSlipped}
				<Badge label={`+${slipDays} d`} tone="negative" />
			{/if}
			{#each pushes as push (push.variationId)}
				<Badge label={`${push.displayNumber} +${push.delayDays} d`} tone="warning" />
			{/each}
		</div>
		{#if dependencies.length > 0}
			<div class="mt-0.5 flex flex-wrap gap-1">
				{#each dependencies as dependency (dependency)}
					<Badge label={dependency} />
				{/each}
			</div>
		{/if}
	</div>
	<div class={ganttLaneClasses}>
		<ProgrammeTodayLine {ruler} />
		<div class={`absolute top-1.5 h-3.5 rounded ${barLook}`} style={barStyleOf(ruler, task.plannedStart, task.plannedEnd)} title={barTitle}>
			<div class="h-full rounded-l bg-ink/35" style={`width:${asPercent(task.progressPercent)}`}></div>
		</div>
		{#each pushes as push (push.variationId)}
			<ProgrammePushBar {ruler} {push} />
		{/each}
		{#if baselined !== null}
			<div
				class="absolute top-[26px] h-1 rounded bg-ink-faint/70"
				style={barStyleOf(ruler, baselined.plannedStart, baselined.plannedEnd)}
				title={`Baseline: ${keptDateOf(baselined.plannedStart)} – ${keptDateOf(baselined.plannedEnd)}`}
			></div>
		{/if}
	</div>
</div>
