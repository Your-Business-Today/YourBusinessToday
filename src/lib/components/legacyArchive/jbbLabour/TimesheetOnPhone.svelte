<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { ArchivedTimesheet } from '$lib/legacyArchives/jbb/labour/archivedTimesheet';

	let { timesheet }: { timesheet: ArchivedTimesheet } = $props();
</script>

<span class="inline-flex flex-wrap items-center gap-2 md:hidden">
	{#if timesheet.isUncoded}<Badge label="uncoded" tone="notStarted" />{/if}
	{#if !timesheet.isUncoded}<span class="font-mono text-xs text-ink-subtle">{timesheet.costCode}</span>{/if}
	<span title={timesheet.rejectionReason}><Badge label={timesheet.statusLabel} tone={timesheet.statusTone} /></span>
</span>
