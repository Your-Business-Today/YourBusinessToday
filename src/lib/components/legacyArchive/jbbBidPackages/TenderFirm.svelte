<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { TenderListEntry } from '$lib/legacyArchives/jbb/bidPackages/bidPackageTender';

	let { entry }: { entry: TenderListEntry } = $props();
</script>

<span class="flex flex-col gap-1">
	<span class="font-medium text-ink">{entry.companyName}</span>
	{#if entry.isProspect}<Badge label="Not in directory" />{/if}
	{#if entry.email === ''}<Badge label="No email address" tone="warning" />{:else}<span class="text-xs text-ink-subtle">{entry.email}</span>{/if}
</span>
