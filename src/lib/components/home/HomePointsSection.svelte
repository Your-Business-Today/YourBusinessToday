<script lang="ts">
	import HomePointItem from './HomePointItem.svelte';
	import type { HomePoint } from '$lib/data/home/homePoint';

	let {
		label,
		points,
		isBanded = false
	}: { label: string; points: HomePoint[]; isBanded?: boolean } = $props();
</script>

<section class={[isBanded && 'border-y border-hairline bg-carriage/60']}>
	<div class="mx-auto max-w-6xl px-6 py-20 md:py-24">
		<h2 class="font-display text-sm tracking-widest text-signal uppercase">{label}</h2>
		<ul class="mt-10 grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] md:gap-12">
			{#each points as point (point.id)}
				<HomePointItem {point} />
			{/each}
		</ul>
	</div>
</section>
