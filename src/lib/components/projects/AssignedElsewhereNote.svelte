<script lang="ts">
	import type { AssignedElsewhereLink } from './assignedElsewhereLinks';

	let { links }: { links: AssignedElsewhereLink[] } = $props();
</script>

{#if links.length > 0}
	<p class="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xs text-ink-subtle">
		<span>Also your move on this project:</span>
		{#each links as link (link.href + link.label)}
			<a class="underline decoration-line underline-offset-2 hover:text-ink" href={link.href}>
				{link.count} on {link.label}
			</a>
		{/each}
	</p>
{/if}
