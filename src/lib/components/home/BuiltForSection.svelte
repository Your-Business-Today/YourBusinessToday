<script lang="ts">
	import ClientBusinessCard from './ClientBusinessCard.svelte';
	import { whatWeHaveBuiltLabel, whatWeHaveBuiltPath } from '$lib/data/builtProducts';
	import { caseStudyBusinesses, caseStudyPath } from '$lib/data/caseStudies';
</script>

<section class="mx-auto max-w-6xl px-6 py-20 md:py-24">
	<p class="font-display text-sm text-action">Who we have built for</p>
	<h2 class="mt-5 max-w-3xl font-display text-3xl leading-tight font-medium md:text-4xl">
		Three businesses already run on one.
	</h2>
	<p class="mt-6 max-w-3xl text-ink-muted">
		Each portal is built around how that business works and belongs to it. Here is the kind of
		business and what runs on its portal.
	</p>
	<div class="mt-12 grid gap-6 md:grid-cols-3">
		{#each caseStudyBusinesses as business (business.id)}
			<ClientBusinessCard {business} />
		{/each}
	</div>
	<div class="mt-10 flex flex-wrap items-center gap-6">
		<a
			href={caseStudyPath}
			class="inline-block rounded border border-action px-6 py-2.5 font-display text-sm
				text-action transition hover:bg-information-ground hover:text-ink"
		>
			Read the case study
		</a>
		<a href={whatWeHaveBuiltPath} class="font-display text-sm text-action underline-offset-4 hover:underline">
			{whatWeHaveBuiltLabel}
		</a>
	</div>
</section>
