<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import type { ActivityLine } from '$lib/legacyArchives/jbb/activity/projectActivity';

	let { lines }: { lines: ActivityLine[] } = $props();
</script>

{#if lines.length === 0}
	<EmptyState message="Nothing has been recorded on this project yet." />
{:else}
	<ul class="divide-y divide-line">
		{#each lines as line (line.key)}
			<li class="flex gap-3 py-2 text-sm">
				<span class="w-12 shrink-0 font-mono text-ink-subtle" title={line.moment}>{line.day}</span>
				<span>{#if line.who !== ''}<span class="font-semibold">{line.who}:</span>{/if} {line.what}</span>
			</li>
		{/each}
	</ul>
{/if}
