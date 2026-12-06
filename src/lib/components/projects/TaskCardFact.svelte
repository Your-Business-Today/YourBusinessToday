<script lang="ts">
	import type { Snippet } from 'svelte';

	let { label, children }: { label: string; children: Snippet } = $props();
</script>

<dt class="font-display text-xs whitespace-nowrap text-ink-faint">
	{label}
</dt>
<dd class="min-w-0">{@render children()}</dd>
