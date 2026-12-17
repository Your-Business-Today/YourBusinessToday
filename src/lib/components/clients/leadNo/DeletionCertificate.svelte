<script lang="ts">
	let { certificate }: { certificate: string } = $props();

	const paragraphs = $derived(certificate.split('\n\n'));
</script>

<div class="flex flex-col gap-2 text-sm">
	{#each paragraphs as paragraph, index (index)}
		<p class={index === 0 ? 'font-semibold' : 'text-ink-muted'}>{paragraph}</p>
	{/each}
</div>
