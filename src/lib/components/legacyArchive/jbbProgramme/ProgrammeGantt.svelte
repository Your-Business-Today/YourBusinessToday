<script lang="ts">
	import ProgrammeExtensionRows from './ProgrammeExtensionRows.svelte';
	import ProgrammeRulerHeader from './ProgrammeRulerHeader.svelte';
	import ProgrammeTaskRowView from './ProgrammeTaskRow.svelte';
	import ProgrammeVariationRows from './ProgrammeVariationRows.svelte';
	import type { ArchivedProgramme } from '$lib/legacyArchives/jbb/programme/archivedProgramme';

	let { programme }: { programme: ArchivedProgramme } = $props();

	const { ruler, taskRows, variationRows, extensionRows } = $derived(programme);
</script>

<div class="overflow-x-auto p-4">
	<div class="min-w-[720px]">
		<ProgrammeRulerHeader {ruler} />
		{#each taskRows as row (row)}
			<ProgrammeTaskRowView {ruler} {row} />
		{/each}
		<ProgrammeVariationRows {ruler} rows={variationRows} />
		<ProgrammeExtensionRows {ruler} rows={extensionRows} />
	</div>
</div>
