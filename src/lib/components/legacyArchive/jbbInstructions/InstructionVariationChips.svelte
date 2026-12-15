<script lang="ts">
	import type { InstructionVariationLink } from '$lib/legacyArchives/jbb/instructions/architectInstructions';

	let { links }: { links: InstructionVariationLink[] } = $props();
</script>

{#if links.length === 0}
	<span class="text-ink-subtle">Not linked</span>
{:else}
	<span class="flex flex-wrap gap-1">
		{#each links as link (link.variationId)}
			<a href={link.href} title={link.title} class="rounded border border-line px-2 font-mono text-xs hover:text-negative">{link.displayNumber}</a>
		{/each}
	</span>
{/if}
