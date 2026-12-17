<script lang="ts">
	import ProgrammeExtensionRowView from './ProgrammeExtensionRow.svelte';
	import { ganttEyebrowClasses, ganttSectionHeadClasses } from './ganttStyles';
	import type { ProgrammeExtensionRow } from '$lib/legacyArchives/jbb/programme/programmeExtensions';
	import type { ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';

	let { ruler, rows }: { ruler: ProgrammeRuler; rows: ProgrammeExtensionRow[] } = $props();
</script>

<div class={ganttSectionHeadClasses}>
	<div class={ganttEyebrowClasses}>Extensions of time <span class="font-normal normal-case">— {rows.length} raised</span></div>
	<div></div>
</div>
{#if rows.length === 0}
	<p class="py-4 text-sm text-ink-subtle">No Extensions of Time were raised on this project.</p>
{/if}
{#each rows as row (row)}
	<ProgrammeExtensionRowView {ruler} {row} />
{/each}
