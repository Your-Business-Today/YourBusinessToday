<script lang="ts">
	import DocumentReviewItem from './DocumentReviewItem.svelte';
	import { clauseChangesSince, reviewBefore } from '$lib/projectDocuments/review/reviewChanges';
	import type { DocumentReview } from '$lib/projectDocuments/review/documentReview';

	let { reviews }: { reviews: DocumentReview[] } = $props();

	const changesOf = (review: DocumentReview) => clauseChangesSince(review, reviewBefore(review, reviews));
</script>

{#if reviews.length === 0}
	<p class="text-sm text-ink-muted">No review yet. Ask your Claude to review this document against your positions; it files the review here.</p>
{:else}
	<div class="flex flex-col divide-y divide-line">
		{#each reviews as review, index (review.id)}
			<DocumentReviewItem {review} changes={changesOf(review)} isOpen={index === 0} />
		{/each}
	</div>
{/if}
