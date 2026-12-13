<script lang="ts">
	import type { Snippet } from 'svelte';

	let { number, heading, children }: { number: number; heading: string; children: Snippet } = $props();
</script>

<li class="flex gap-4">
	<span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-action font-medium text-action-ink" aria-hidden="true">{number}</span>
	<div class="flex min-w-0 flex-col gap-2">
		<h2 class="font-display text-xl font-medium">{heading}</h2>
		{@render children()}
	</div>
</li>
