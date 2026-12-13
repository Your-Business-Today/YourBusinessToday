<script lang="ts">
	import type { PrintedSection } from '$lib/legacyArchives/jbb/contractorsReports/reportSections';
	import ReportLines from './ReportLines.svelte';

	let { section }: { section: PrintedSection } = $props();
</script>

<section class="space-y-2 border-t border-line pt-4 first:border-t-0 first:pt-0">
	<h3 class="text-base font-semibold text-ink">{section.title}</h3>
	{#each section.paragraphs as paragraph, place (place)}
		<p class="text-sm text-ink">{paragraph}</p>
	{/each}
	{#each section.groups as group, place (place)}
		<div class="space-y-1">
			<h4 class="text-sm font-semibold text-ink">{group.heading}</h4>
			<ReportLines lines={group.lines} />
		</div>
	{/each}
	<ReportLines lines={section.lines} />
</section>
