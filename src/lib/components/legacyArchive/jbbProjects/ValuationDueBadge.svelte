<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { valuationDueReadingOf } from './valuationDueBadge';
	import type { ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';

	let { listing }: { listing: ArchivedProjectListing } = $props();

	const reading = $derived(valuationDueReadingOf(listing));
	const pill = $derived(reading.pill);
</script>

<span class={['inline-flex items-center gap-2', reading.isMuted && 'text-ink-subtle']}>
	{reading.text}
	{#if pill !== null}
		<Badge label={pill.label} tone={pill.tone} />
	{/if}
</span>
