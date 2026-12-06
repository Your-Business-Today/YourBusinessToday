<script lang="ts">
	let { src, alt, sizeClasses }: { src: string; alt: string; sizeClasses: string } = $props();

	let isLoaded = $state(false);
</script>

<span class={`relative block shrink-0 ${sizeClasses}`}>
	{#if !isLoaded}
		<span aria-hidden="true" class="absolute inset-0 animate-skeleton-breath rounded-md bg-raised"></span>
	{/if}
	<img
		{src}
		{alt}
		loading="lazy"
		onload={() => (isLoaded = true)}
		onerror={() => (isLoaded = true)}
		class={`rounded-md border border-line object-cover transition-opacity duration-300 ${sizeClasses}`}
		class:opacity-0={!isLoaded}
	/>
</span>
