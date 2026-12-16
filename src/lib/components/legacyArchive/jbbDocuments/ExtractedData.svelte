<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ExtractionDimensions from './ExtractionDimensions.svelte';
	import ExtractionNotes from './ExtractionNotes.svelte';
	import ExtractionShapes from './ExtractionShapes.svelte';
	import type { DocumentExtraction } from '$lib/legacyArchives/jbb/documents/documentExtraction';

	let { extraction }: { extraction: DocumentExtraction | null } = $props();

	const sectionHeadingClasses = 'px-6 pt-4 pb-2 text-sm font-semibold text-ink';
</script>

<DashboardPanel>
	<h2 class="px-6 pt-4 text-base font-semibold text-ink">Extracted data</h2>
	{#if extraction === null}
		<p class="px-6 py-4 text-sm text-ink-subtle">No data was extracted from the latest revision.</p>
	{:else}
		<p class="px-6 pt-2 text-xs text-ink-subtle">{extraction.summary} · scale {extraction.scaleText}</p>
		{#if extraction.markupsNote !== ''}<p class="px-6 pt-2 text-xs text-ink-subtle">{extraction.markupsNote}</p>{/if}
		<details class="border-t border-line mt-3">
			<summary class={sectionHeadingClasses}>Dimensions ({extraction.dimensions.length})</summary>
			<ExtractionDimensions dimensions={extraction.dimensions} />
		</details>
		<details class="border-t border-line">
			<summary class={sectionHeadingClasses}>Notes & callouts ({extraction.notes.length})</summary>
			<ExtractionNotes notes={extraction.notes} />
		</details>
		<details class="border-t border-line">
			<summary class={sectionHeadingClasses}>Shapes ({extraction.shapes.length})</summary>
			<ExtractionShapes shapes={extraction.shapes} />
		</details>
	{/if}
</DashboardPanel>
