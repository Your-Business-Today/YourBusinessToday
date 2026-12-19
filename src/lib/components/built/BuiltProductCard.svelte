<script lang="ts">
	import type { BuiltProduct } from '$lib/data/builtProducts';

	let { product }: { product: BuiltProduct } = $props();
</script>

<article class="flex flex-col gap-4">
	<div class="flex flex-wrap items-center gap-3">
		<h2 class="font-display text-3xl font-semibold">{product.name}</h2>
		<span class="rounded-full bg-information-ground px-3 py-1 text-sm text-ink">{product.stage}</span>
	</div>
	<p class="text-sm text-action">{product.forWhom}</p>
	<p class="font-display text-xl leading-snug font-medium">{product.headline}</p>
	<p class="text-ink-muted">{product.summary}</p>
	<p class="text-sm text-ink-subtle">{product.boundary}</p>
	<a
		href={product.websiteAddress}
		rel="noopener"
		class="self-start rounded border border-action px-6 py-2.5 font-display text-sm text-action transition hover:bg-information-ground hover:text-ink"
	>
		Visit {product.websiteHost}
	</a>
</article>
