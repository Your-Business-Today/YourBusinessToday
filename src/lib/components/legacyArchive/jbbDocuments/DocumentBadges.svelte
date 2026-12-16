<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { DocumentBadge } from '$lib/legacyArchives/jbb/documents/documentBadges';

	let { badges }: { badges: DocumentBadge[] } = $props();
</script>

<span class="inline-flex flex-wrap gap-1">
	{#each badges as badge (badge.label)}
		<Badge label={badge.label} tone={badge.tone} />
	{/each}
</span>
