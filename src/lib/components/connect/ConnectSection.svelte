<script lang="ts">
	import type { Snippet } from 'svelte';

	let { stepNumber, heading, children }: { stepNumber: number; heading: string; children: Snippet } = $props();
</script>

<section class="flex flex-col gap-4 rounded-md border border-line bg-surface p-6">
	<h2 class="font-display text-xl font-medium">
		<span class="text-action">{stepNumber}.</span>
		{heading}
	</h2>
	{@render children()}
</section>
