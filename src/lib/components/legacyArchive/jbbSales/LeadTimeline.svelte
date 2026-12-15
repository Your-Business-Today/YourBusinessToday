<script lang="ts">
	import LeadTimelineEntry from './LeadTimelineEntry.svelte';
	import type { LeadActivity } from '$lib/legacyArchives/jbb/sales/leadTimeline';

	let { timeline }: { timeline: LeadActivity[] } = $props();
</script>

<h2 class="px-6 pt-4 text-base font-semibold text-ink">Timeline</h2>
<ol class="flex flex-col gap-4 px-6 py-4">
	{#each timeline as activity (activity.activityId)}
		<LeadTimelineEntry {activity} />
	{:else}
		<li class="text-sm text-ink-subtle italic">Nothing logged yet.</li>
	{/each}
</ol>
