<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { describeDistance } from '$lib/data/distance';
	import { businessHref } from '$lib/data/businessProfiles/businessesPages';
	import { describeReviewSummary } from '$lib/data/businessProfiles/reviewSummary';
	import type { RecommendedBusiness } from '$lib/data/businessProfiles/businessProfile';
	import { businessesWords } from './businessesWords';

	let { recommended }: { recommended: RecommendedBusiness[] } = $props();

	const columns = [
		{ key: 'business', label: 'Business' },
		{ key: 'skills', label: 'Skills', isWideOnly: true },
		{ key: 'distance', label: 'Distance' },
		{ key: 'reviews', label: 'Reviews' }
	];
</script>

<RecordsTable
	label="Businesses found"
	{columns}
	rows={recommended}
	keyOf={({ profile }) => profile.organisationId}
	hrefOf={({ profile }) => businessHref(profile.organisationId)}
	emptyMessage={businessesWords.noneFound}
	isCardsOnPhone
>
	{#snippet cells({ profile, milesAway, reviews })}
		<RecordsCell label="Business"><a href={businessHref(profile.organisationId)} class="font-medium text-ink underline-offset-2 hover:underline">{profile.tradingName}</a></RecordsCell>
		<RecordsCell label="Skills" isWideOnly>{profile.skills.join(', ')}</RecordsCell>
		<RecordsCell label="Distance">{describeDistance(milesAway)}</RecordsCell>
		<RecordsCell label="Reviews">{describeReviewSummary(reviews)}</RecordsCell>
	{/snippet}
</RecordsTable>
