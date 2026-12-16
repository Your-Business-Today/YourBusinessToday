<script lang="ts">
	import ProgrammePushBar from './ProgrammePushBar.svelte';
	import ProgrammeTodayLine from './ProgrammeTodayLine.svelte';
	import VariationStatusPill from '../jbbVariations/VariationStatusPill.svelte';
	import { ganttLaneClasses, ganttRowClasses } from './ganttStyles';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { landsOnTextOf, type ProgrammeVariationRow } from '$lib/legacyArchives/jbb/programme/programmeVariations';
	import { pointStyleOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import { variationHrefOf } from '$lib/legacyArchives/jbb/variations/variationRegister';

	let { ruler, row }: { ruler: ProgrammeRuler; row: ProgrammeVariationRow } = $props();

	const { variation, marker, pushes } = $derived(row);
	const markerStyle = $derived(pointStyleOf(ruler, marker));
	const markerWord = $derived(variation.issuedAt === '' ? 'raised' : 'issued');
</script>

<div class={ganttRowClasses}>
	<div class="py-1.5 pr-3">
		<div class="flex items-center gap-1.5">
			<span class="shrink-0 font-mono text-xs text-ink-muted">{variation.displayNumber}</span>
			<a href={variationHrefOf(variation)} class="truncate text-sm text-ink hover:underline" title="Open the variation">{variation.title}</a>
			<VariationStatusPill {variation} />
		</div>
		<p class="mt-0.5 text-xs text-ink-subtle">{landsOnTextOf(row)}</p>
	</div>
	<div class={ganttLaneClasses}>
		<ProgrammeTodayLine {ruler} />
		{#if markerStyle !== null}
			<div
				class="absolute top-[11px] -ml-[5px] h-2.5 w-2.5 rotate-45 bg-information/80"
				style={markerStyle}
				title={`${variation.displayNumber} ${markerWord} ${keptDateOf(marker)}`}
			></div>
		{/if}
		{#each pushes as push (push.programmeTaskId)}
			<ProgrammePushBar {ruler} {push} />
		{/each}
	</div>
</div>
