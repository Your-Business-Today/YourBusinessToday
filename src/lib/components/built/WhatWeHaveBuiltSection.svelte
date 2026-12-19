<script lang="ts">
	import BuiltProductCard from './BuiltProductCard.svelte';
	import { builtProducts, whatWeHaveBuiltLabel } from '$lib/data/builtProducts';
</script>

<section class="border-b border-line">
	<div class="mx-auto max-w-6xl px-6 py-20 md:py-24">
		<p class="font-display text-sm text-action">Your Business Today</p>
		<h1 class="mt-5 font-display text-4xl leading-tight font-semibold md:text-6xl">
			{whatWeHaveBuiltLabel}<span class="text-action">.</span>
		</h1>
		<p class="mt-5 max-w-3xl text-lg text-ink-subtle">
			Beside the portals we build for businesses, we build products of our own. Each is added here when it is ready
			to be used.
		</p>
		<div class="mt-12 grid gap-12">
			{#each builtProducts as product (product.id)}
				<BuiltProductCard {product} />
			{/each}
		</div>
	</div>
</section>
