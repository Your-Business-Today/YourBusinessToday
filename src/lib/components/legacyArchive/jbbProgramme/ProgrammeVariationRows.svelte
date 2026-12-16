<script lang="ts">
	import ProgrammeVariationRowView from './ProgrammeVariationRow.svelte';
	import { ganttEyebrowClasses, ganttSectionHeadClasses } from './ganttStyles';
	import type { ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import type { ProgrammeVariationRow } from '$lib/legacyArchives/jbb/programme/programmeVariations';

	let { ruler, rows }: { ruler: ProgrammeRuler; rows: ProgrammeVariationRow[] } = $props();
</script>

<div class={ganttSectionHeadClasses}>
	<div class={ganttEyebrowClasses}>Variations <span class="font-normal normal-case">— {rows.length} on the programme</span></div>
	<div></div>
</div>
{#if rows.length === 0}
	<p class="py-4 text-sm text-ink-subtle">No variations on the programme — every variation but a rejected one appears here from the moment it is raised.</p>
{/if}
{#each rows as row (row)}
	<ProgrammeVariationRowView {ruler} {row} />
{/each}
