<script lang="ts">
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { CallGap } from '$lib/data/phoneLines/archivedCall';

	let { gaps }: { gaps: CallGap[] } = $props();
</script>

{#each gaps as gap (gap.from)}
	<p class="rounded-md border border-caution bg-caution-ground px-4 py-3 text-sm text-ink-muted">
		<strong>Gap.</strong> Calls from {formatUkDateTime(gap.from)} to {formatUkDateTime(gap.to)} UK time could not be fetched, so they are not in this log.
		{gap.reason}.
	</p>
{/each}
