<script lang="ts">
	import type { Snippet } from 'svelte';

	let { isEmpty, emptyText, children }: { isEmpty: boolean; emptyText: string; children: Snippet } = $props();
</script>

{#if isEmpty}
	<p class="px-6 py-5 text-center text-xs text-ink-subtle">{emptyText}</p>
{/if}
{#if !isEmpty}
	<ul class="divide-y divide-line">{@render children()}</ul>
{/if}
