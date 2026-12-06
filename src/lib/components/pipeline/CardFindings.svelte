<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import CardFinding from './CardFinding.svelte';
	import WarmestRouteSection from '$lib/components/network/WarmestRouteSection.svelte';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();
</script>

<div class="flex min-w-0 flex-col gap-4 p-6">
	<ol class="flex flex-col gap-3">
		{#each card.research as { topic, kept }, index (topic)}
			<CardFinding companyNumber={card.companyNumber} {topic} {kept} number={index + 1} />
		{:else}
			<li><EmptyState message="No findings yet." /></li>
		{/each}
	</ol>
	<WarmestRouteSection route={card.route} subjectName={card.name} />
</div>
