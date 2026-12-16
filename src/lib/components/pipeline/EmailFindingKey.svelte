<script lang="ts">
	import type { FindingKeyEntry } from '$lib/data/pipeline/findingNumbers';

	let { entries }: { entries: FindingKeyEntry[] } = $props();
</script>

{#if entries.length > 0}
	<p class="text-xs text-ink-subtle">
		The small numbers say which finding each paragraph came from:
		{#each entries as { number, label }, index (number)}
			<span class="font-display font-semibold text-positive">{number}</span> {label}{index < entries.length - 1 ? ', ' : '.'}
		{/each}
		They are not sent.
	</p>
{/if}
