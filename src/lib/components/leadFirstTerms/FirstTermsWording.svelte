<script lang="ts">
	import type { LegalSection } from '$lib/data/legalDocument';

	let { sections }: { sections: LegalSection[] } = $props();
</script>

<ol class="flex flex-col gap-5">
	{#each sections as section, index (section.heading)}
		<li class="flex flex-col gap-2">
			<h2 class="font-display text-lg text-ink">{index + 1}. {section.heading}</h2>
			{#each section.paragraphs as paragraph (paragraph)}
				<p class="text-ink-muted">{paragraph}</p>
			{/each}
		</li>
	{/each}
</ol>
