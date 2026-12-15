<script lang="ts">
	import { formatBritishDate, formatUkTime } from '$lib/data/britishDate';
	import type { LeadActivity } from '$lib/legacyArchives/jbb/sales/leadTimeline';

	let { timeline }: { timeline: LeadActivity[] } = $props();
</script>

<h2 class="px-6 pt-4 text-base font-semibold text-ink">Timeline</h2>
{#if timeline.length === 0}
	<p class="px-6 py-4 text-sm text-ink-subtle italic">Nothing logged yet.</p>
{:else}
	<ol class="flex flex-col gap-4 px-6 py-4">
		{#each timeline as activity (activity.activityId)}
			<li class="flex gap-4">
				<p class="w-28 shrink-0 text-xs text-ink-subtle">{formatBritishDate(activity.occurredAt)}<br />{formatUkTime(activity.occurredAt)}</p>
				<div class="min-w-0">
					<p class="text-xs font-medium {activity.kindClasses}">{activity.kindName}</p>
					<p class="text-sm whitespace-pre-wrap text-ink">{activity.summary}</p>
					{#if activity.recordedByEmail !== ''}
						<p class="text-xs text-ink-subtle">{activity.recordedByEmail}</p>
					{/if}
				</div>
			</li>
		{/each}
	</ol>
{/if}
