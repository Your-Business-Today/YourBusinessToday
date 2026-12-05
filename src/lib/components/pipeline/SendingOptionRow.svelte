<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, description, children }: { title: string; description: string; children: Snippet } = $props();
</script>

<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
	<div class="flex max-w-prose min-w-0 flex-col gap-1">
		<h3 class="font-display text-sm font-medium text-chalk">{title}</h3>
		<p class="text-xs text-chalk-subtle">{description}</p>
	</div>
	{@render children()}
</div>
