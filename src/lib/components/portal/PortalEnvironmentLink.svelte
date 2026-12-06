<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	let { environmentUrl }: { environmentUrl: string } = $props();
</script>

{#if environmentUrl !== ''}
	<a
		href={environmentUrl}
		target="_blank"
		rel="noopener"
		class="inline-flex items-center gap-1 truncate text-xs text-ink-subtle transition hover:text-action"
	>
		Open your system<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" />
	</a>
{/if}
