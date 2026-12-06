<script lang="ts">
	import DiscoveryCallButton from '../site/DiscoveryCallButton.svelte';
	import HeroPromiseRow from './HeroPromiseRow.svelte';
	import HeroMockup from './mockup/HeroMockup.svelte';
	import { heroAudience, heroHeadline, heroIntroduction, heroPromises } from '$lib/data/home/heroCopy';
</script>

<section class="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_1fr]">
	<div class="flex flex-col gap-6">
		<p class="font-display text-sm text-action">{heroAudience}</p>
		<h1 class="font-display text-4xl leading-tight font-bold text-ink md:text-5xl">
			{heroHeadline}<span class="text-mark">.</span>
		</h1>
		<p class="max-w-prose text-lg text-ink-muted">{heroIntroduction}</p>
		<DiscoveryCallButton isSolid hasCalendarIcon class="w-fit" />
		<div class="mt-2 flex flex-col gap-3">
			{#each heroPromises as promise (promise.id)}
				<HeroPromiseRow {promise} />
			{/each}
		</div>
	</div>
	<HeroMockup />
</section>
