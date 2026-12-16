<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ExtractionSections from './ExtractionSections.svelte';
	import type { DocumentExtraction } from '$lib/legacyArchives/jbb/documents/documentExtraction';

	let { extraction }: { extraction: DocumentExtraction | null } = $props();
</script>

<DashboardPanel>
	<h2 class="px-6 pt-4 text-base font-semibold text-ink">Extracted data</h2>
	{#if extraction === null}
		<p class="px-6 py-4 text-sm text-ink-subtle">No data was extracted from the latest revision.</p>
	{:else}
		<ExtractionSections {extraction} />
	{/if}
</DashboardPanel>
