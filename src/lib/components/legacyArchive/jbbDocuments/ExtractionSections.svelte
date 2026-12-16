<script lang="ts">
	import ExtractionDimensions from './ExtractionDimensions.svelte';
	import ExtractionNotes from './ExtractionNotes.svelte';
	import ExtractionShapes from './ExtractionShapes.svelte';
	import type { DocumentExtraction } from '$lib/legacyArchives/jbb/documents/documentExtraction';

	let { extraction }: { extraction: DocumentExtraction } = $props();

	const { summary, scaleText, markupsNote, dimensions, notes, shapes } = $derived(extraction);
	const sectionHeadingClasses = 'px-6 pt-4 pb-2 text-sm font-semibold text-ink';
</script>

<p class="px-6 pt-2 text-xs text-ink-subtle">{summary} · scale {scaleText}</p>
{#if markupsNote !== ''}<p class="px-6 pt-2 text-xs text-ink-subtle">{markupsNote}</p>{/if}
<details class="mt-3 border-t border-line">
	<summary class={sectionHeadingClasses}>Dimensions ({dimensions.length})</summary>
	<ExtractionDimensions {dimensions} />
</details>
<details class="border-t border-line">
	<summary class={sectionHeadingClasses}>Notes & callouts ({notes.length})</summary>
	<ExtractionNotes {notes} />
</details>
<details class="border-t border-line">
	<summary class={sectionHeadingClasses}>Shapes ({shapes.length})</summary>
	<ExtractionShapes {shapes} />
</details>
