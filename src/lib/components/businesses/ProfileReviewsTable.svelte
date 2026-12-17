<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { BusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReview';
	import { businessesWords } from './businessesWords';

	let { reviews }: { reviews: BusinessProfileReview[] } = $props();

	const columns = [
		{ key: 'stars', label: 'Stars' },
		{ key: 'review', label: 'Review' },
		{ key: 'reviewer', label: 'From' },
		{ key: 'writtenAt', label: 'Written', isWideOnly: true }
	];
</script>

<RecordsTable label={businessesWords.reviewsTitle} {columns} rows={reviews} keyOf={(review) => review.id} emptyMessage={businessesWords.noReviews} isCardsOnPhone>
	{#snippet cells(review)}
		<RecordsCell label="Stars">{review.rating} of 5</RecordsCell>
		<RecordsCell label="Review"><span class="whitespace-pre-line">{review.words}</span></RecordsCell>
		<RecordsCell label="From">{review.reviewerName}</RecordsCell>
		<RecordsCell label="Written" isWideOnly>{formatBritishDate(review.writtenAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
