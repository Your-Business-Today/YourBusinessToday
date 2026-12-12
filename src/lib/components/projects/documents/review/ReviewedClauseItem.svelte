<script lang="ts">
	import { clauseRatingWords, clauseRatings, type ClauseRating } from '$lib/data/documentReviewRules';
	import { clauseChangeKinds, type ClauseChange } from '$lib/projectDocuments/review/reviewChanges';
	import type { ReviewedClause } from '$lib/projectDocuments/review/documentReview';

	let { clause, change }: { clause: ReviewedClause; change: ClauseChange | undefined } = $props();

	const ratingBorders: Record<ClauseRating, string> = {
		[clauseRatings.acceptable]: 'border-positive',
		[clauseRatings.negotiate]: 'border-caution',
		[clauseRatings.unacceptable]: 'border-negative'
	};

	const changeWords = $derived.by(() => {
		if (change === undefined) return '';
		if (change.kind === clauseChangeKinds.new) return 'New since the last review';
		return `Was ${clauseRatingWords[change.ratingBefore]}`;
	});
</script>

<li class={`flex flex-col gap-1 border-l-4 py-2 pl-3 ${ratingBorders[clause.rating]}`}>
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<span class="text-sm font-semibold text-ink">{clause.clauseReference}</span>
		<span class="text-xs text-ink-subtle">{clauseRatingWords[clause.rating]}{changeWords === '' ? '' : ` · ${changeWords}`}</span>
	</div>
	{#if clause.clauseText !== null}
		<blockquote class="text-sm italic text-ink-muted">{clause.clauseText}</blockquote>
	{/if}
	<p class="text-sm text-ink">{clause.finding}</p>
	{#if clause.askFor !== null}
		<p class="text-sm text-ink"><span class="font-semibold">Ask for:</span> {clause.askFor}</p>
	{/if}
</li>
