<script lang="ts">
	import CardFinding from './CardFinding.svelte';
	import WarmestRouteSection from '$lib/components/network/WarmestRouteSection.svelte';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();
</script>

<div class="flex min-w-0 flex-col gap-4 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">What we found</h3>
	<ol class="flex flex-col gap-3">
		{#each card.research as { topic, kept }, index (topic)}
			<CardFinding companyNumber={card.companyNumber} {topic} {kept} number={index + 1} />
		{/each}
	</ol>
	<WarmestRouteSection route={card.route} subjectName={card.name} />
</div>
