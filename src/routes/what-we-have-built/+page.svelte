<script lang="ts">
	import BuiltProductCard from '$lib/components/built/BuiltProductCard.svelte';
	import DiscoveryCallSection from '$lib/components/home/DiscoveryCallSection.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import { builtProducts, whatWeHaveBuiltLabel, whatWeHaveBuiltPath } from '$lib/data/builtProducts';

	const pageTitle = `${whatWeHaveBuiltLabel} | Your Business Today`;
	const pageDescription = 'The products Your Business Today has built and runs under its own name, beside the portals we build for businesses.';
</script>

<PageMeta title={pageTitle} description={pageDescription} path={whatWeHaveBuiltPath} />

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
<DiscoveryCallSection />
