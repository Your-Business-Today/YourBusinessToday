<script lang="ts">
	import type { Snippet } from 'svelte';

	let { element = $bindable(), children }: { element?: HTMLElement; children: Snippet } = $props();
</script>

<section
	bind:this={element}
	id="take-home"
	aria-label="Your take-home estimate"
	class="relative isolate flex min-w-0 flex-col gap-6 overflow-hidden rounded-md border border-action
		bg-linear-to-br from-surface to-page p-6 shadow-signal/5 sm:p-8 md:sticky md:top-20"
>
	<div class="flex items-center justify-between gap-3">
		<p class="font-mono text-xs text-ink-muted">Your take-home estimate</p>
		<span class="flex items-center gap-1.5 rounded border border-positive px-2.5 py-1 text-xs text-positive">
			<span class="size-1.5 rounded-full bg-positive" aria-hidden="true"></span>Live
		</span>
	</div>
	{@render children()}
</section>
