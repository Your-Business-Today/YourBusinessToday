<script lang="ts">
	import LineIcon from '../site/LineIcon.svelte';
	import type { HomePoint } from '$lib/data/home/homePoint';

	let { point }: { point: HomePoint } = $props();
</script>

<li class="flex flex-col gap-3">
	<LineIcon kind={point.icon} class="h-8 w-8 text-signal" />
	<h3 class="font-display text-xl font-medium">{point.title}<span class="text-signal">.</span></h3>
	<p class="text-chalk/70">{point.line}</p>
</li>
