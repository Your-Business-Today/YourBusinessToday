<script lang="ts">
	let { lines = 3, label = 'Loading' }: { lines?: number; label?: string } = $props();

	const lineWidths = ['w-11/12', 'w-3/4', 'w-5/6', 'w-2/3'];
</script>

<div role="status" aria-label={label} class="flex flex-col gap-3 p-6">
	{#each { length: lines } as _, index (index)}
		<span class={`block h-3.5 animate-skeleton-breath rounded bg-raised ${lineWidths[index % lineWidths.length]}`} aria-hidden="true"></span>
	{/each}
</div>
