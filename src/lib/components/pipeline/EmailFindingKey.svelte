<script lang="ts">
	import type { FindingKeyEntry } from '$lib/data/pipeline/findingNumbers';

	let { entries }: { entries: FindingKeyEntry[] } = $props();
</script>

{#if entries.length > 0}
	<div class="flex flex-col gap-1 text-xs text-ink-subtle">
		<p>The small numbers say which finding each paragraph came from. They are not sent.</p>
		<ul class="flex flex-wrap gap-x-4 gap-y-1">
			{#each entries as { number, label } (number)}
				<li><span class="font-display font-semibold text-positive">{number}</span> {label}</li>
			{/each}
		</ul>
	</div>
{/if}
