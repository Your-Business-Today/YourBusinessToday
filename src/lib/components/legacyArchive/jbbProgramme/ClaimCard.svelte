<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		reference,
		title,
		description,
		href = null,
		aside,
		children
	}: { reference: string; title: string; description: string; href?: string | null; aside: Snippet; children?: Snippet } = $props();
</script>

<li class="px-6 py-3">
	<div class="flex flex-wrap items-center justify-between gap-2">
		<div class="flex items-center gap-2">
			<span class="font-mono text-xs text-ink-muted">{reference}</span>
			{#if href === null}
				<span class="text-sm font-medium text-ink">{title}</span>
			{/if}
			{#if href !== null}
				<a {href} class="text-sm font-medium text-ink hover:underline">{title}</a>
			{/if}
		</div>
		<div class="flex flex-wrap items-center gap-2">{@render aside()}</div>
	</div>
	{@render children?.()}
	{#if description !== ''}
		<p class="mt-1 line-clamp-2 text-xs text-ink-subtle">{description}</p>
	{/if}
</li>
