<script lang="ts">
	import type { Snippet } from 'svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { title, note = '', children }: { title: string; note?: string; children: Snippet } = $props();
</script>

<DashboardPanel>
	<div class="flex flex-wrap items-baseline justify-between gap-2 px-6 pt-4">
		<h2 class="text-base font-semibold text-ink">{title}</h2>
		{#if note !== ''}<span class="text-xs text-ink-subtle">{note}</span>{/if}
	</div>
	{@render children()}
</DashboardPanel>
