<script lang="ts">
	import ReviewedClauseItem from './ReviewedClauseItem.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { ClauseChange } from '$lib/projectDocuments/review/reviewChanges';
	import type { DocumentReview } from '$lib/projectDocuments/review/documentReview';

	let { review, changes, isOpen }: { review: DocumentReview; changes: Map<number, ClauseChange>; isOpen: boolean } = $props();
</script>

<details open={isOpen} class="flex flex-col gap-2 py-3">
	<summary class="cursor-pointer text-sm font-semibold text-ink">Version {review.versionNumber} · {formatUkDateTime(review.reviewedAt)}</summary>
	<p class="py-2 text-sm text-ink">{review.summary}</p>
	<ul class="flex flex-col gap-2">
		{#each review.clauses as clause (clause.position)}
			<ReviewedClauseItem {clause} change={changes.get(clause.position)} />
		{/each}
	</ul>
</details>
