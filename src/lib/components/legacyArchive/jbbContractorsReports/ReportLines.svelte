<script lang="ts">
	let { lines }: { lines: string[] } = $props();
	const hasLines = $derived(lines.length > 0);
</script>

{#if hasLines}
	<ul class="list-disc space-y-1 pl-5 text-sm text-ink">
		{#each lines as line, place (place)}
			<li>{line}</li>
		{/each}
	</ul>
{/if}
