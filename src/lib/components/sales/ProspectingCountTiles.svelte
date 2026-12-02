<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import type { ProspectingCounts } from '$lib/data/prospecting/prospectingCounts';

	let { counts }: { counts: ProspectingCounts } = $props();

	const reviewTone = $derived(counts.awaitingReviewCount > 0 ? 'attention' : 'plain');
	const sentTone = $derived(counts.sentCount > 0 ? 'go' : 'plain');
	const bookedTone = $derived(counts.bookedCount > 0 ? 'go' : 'plain');
</script>

<div class="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-7">
	<StatTile label="Picked" value={`${counts.pickedCount}`} caption="firms YBT chose" />
	<StatTile label="Emails found" value={`${counts.emailsFoundCount}`} caption="on the firm's own pages" />
	<StatTile label="Drafted" value={`${counts.draftedCount}`} caption="approaches written" />
	<StatTile label="Awaiting review" value={`${counts.awaitingReviewCount}`} caption="in the open batch" tone={reviewTone} />
	<StatTile label="Sent" value={`${counts.sentCount}`} caption="approaches gone out" tone={sentTone} />
	<StatTile label="Replied" value={`${counts.repliedCount}`} caption="wanting to hear more" />
	<StatTile label="Booked" value={`${counts.bookedCount}`} caption="meetings chosen" tone={bookedTone} />
</div>
