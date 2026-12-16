<script lang="ts">
	import ProgrammeTodayLine from './ProgrammeTodayLine.svelte';
	import RequestStatusPill from '../jbbRequests/RequestStatusPill.svelte';
	import { barStyleOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import { extensionDaysTextOf, type ProgrammeExtensionRow } from '$lib/legacyArchives/jbb/programme/programmeExtensions';
	import { ganttLaneClasses, ganttRowClasses } from './ganttStyles';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';

	let { ruler, row }: { ruler: ProgrammeRuler; row: ProgrammeExtensionRow } = $props();

	const { eot, from, claimedTo, grantedTo, daysClaimed, daysGranted } = $derived(row);
</script>

<div class={ganttRowClasses}>
	<div class="py-1.5 pr-3">
		<div class="flex items-center gap-1.5">
			<span class="shrink-0 font-mono text-xs text-ink-muted">{eot.reference}</span>
			<a href={requestHrefOf(eot)} class="truncate text-sm text-ink hover:underline" title="Open the Extension of Time">{eot.title}</a>
		</div>
		<div class="mt-0.5 flex items-center gap-1.5">
			<RequestStatusPill request={eot} />
			<span class="text-xs text-ink-subtle">{extensionDaysTextOf(row)}</span>
		</div>
	</div>
	<div class={ganttLaneClasses}>
		<ProgrammeTodayLine {ruler} />
		{#if from !== null && claimedTo !== null}
			<div
				class="absolute top-1.5 h-3.5 rounded border border-dashed border-caution bg-caution/15"
				style={barStyleOf(ruler, from, claimedTo)}
				title={`Claimed ${daysClaimed} d: completion ${keptDateOf(from)} → ${keptDateOf(claimedTo)}`}
			></div>
		{/if}
		{#if from !== null && grantedTo !== null}
			<div
				class="absolute top-1.5 h-3.5 rounded bg-caution/70"
				style={barStyleOf(ruler, from, grantedTo)}
				title={`Granted ${daysGranted} d: completion ${keptDateOf(from)} → ${keptDateOf(grantedTo)}`}
			></div>
		{/if}
	</div>
</div>
