<script lang="ts">
	import { formatBritishDate, formatUkTime } from '$lib/data/britishDate';
	import type { LeadActivity } from '$lib/legacyArchives/jbb/sales/leadTimeline';

	let { activity }: { activity: LeadActivity } = $props();
</script>

<li class="flex gap-4">
	<p class="w-28 shrink-0 text-xs text-ink-subtle">{formatBritishDate(activity.occurredAt)}<br />{formatUkTime(activity.occurredAt)}</p>
	<div class="min-w-0">
		<p class="text-xs font-medium {activity.kindClasses}">{activity.kindName}</p>
		<p class="text-sm whitespace-pre-wrap text-ink">{activity.summary}</p>
		{#if activity.recordedByEmail !== ''}<p class="text-xs text-ink-subtle">{activity.recordedByEmail}</p>{/if}
	</div>
</li>
