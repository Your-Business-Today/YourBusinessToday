<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	let { fact }: { fact: { label: string; href?: string; detail?: string } } = $props();
</script>

<li class="min-w-0 truncate" title={fact.detail}>
	{#if fact.href === undefined}
		{fact.label}
	{:else}
		<a href={fact.href} target="_blank" rel="noopener" class="inline-flex items-center gap-1 transition hover:text-action">
			{fact.label}<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" />
		</a>
	{/if}
</li>
