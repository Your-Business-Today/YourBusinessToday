<script lang="ts">
	import type { ExtractedNote } from '$lib/legacyArchives/jbb/documents/documentExtraction';

	let { notes }: { notes: ExtractedNote[] } = $props();
</script>

{#if notes.length === 0}
	<p class="px-6 py-3 text-sm text-ink-subtle">No notes or callouts were read from this sheet.</p>
{:else}
	<ul class="divide-y divide-line">
		{#each notes as note (note.key)}
			<li class="px-6 py-2 text-sm"><span class="mr-2 text-xs text-ink-subtle">{note.at}</span><span class="text-ink">{note.text}</span></li>
		{/each}
	</ul>
{/if}
