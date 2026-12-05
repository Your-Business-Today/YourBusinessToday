<script lang="ts">
	import { fade } from 'svelte/transition';
	import { progressLineEnd } from '$lib/client/motion';
	import { SlowNavigation } from '$lib/client/slowNavigation.svelte';

	const slowNavigation = new SlowNavigation();
</script>

{#if slowNavigation.isActive}
	<div
		role="progressbar"
		aria-label="Loading the page"
		out:fade={progressLineEnd}
		class="pointer-events-none absolute inset-x-0 top-full z-40 h-[3px] print:hidden"
	>
		<div class="h-full w-0 animate-progress-line bg-action motion-reduce:w-4/5 motion-reduce:animate-none"></div>
	</div>
{/if}
