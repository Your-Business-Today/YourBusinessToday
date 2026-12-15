<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { strategiesHref, strategyLineOf, type ArchivedStrategy } from '$lib/legacyArchives/jbb/sales/salesStrategy';

	let { strategy }: { strategy: ArchivedStrategy } = $props();
</script>

<a href={strategiesHref} class="text-sm text-ink-subtle hover:text-ink">← Strategies</a>
<div class="flex flex-wrap items-center gap-2">
	<PageTitle size="compact">{strategy.name}</PageTitle>
	<Badge label={strategy.statusName} tone={strategy.statusTone} />
</div>
<p class="text-sm text-ink-subtle">{strategyLineOf(strategy)} · owned by {strategy.ownerEmail}</p>
{#if strategy.researchError !== ''}
	<p class="rounded-md border border-line bg-negative-ground px-4 py-3 text-sm whitespace-pre-wrap text-negative">The research didn't complete. {strategy.researchError}</p>
{/if}
