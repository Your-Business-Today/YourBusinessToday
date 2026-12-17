<script lang="ts">
	import BusinessProfilePanel from '$lib/components/organisations/businessProfile/BusinessProfilePanel.svelte';
	import ProfileReviewsTable from '$lib/components/businesses/ProfileReviewsTable.svelte';
	import ReviewForm from '$lib/components/businesses/ReviewForm.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { businessesLabel, businessesPath } from '$lib/data/businessProfiles/businessesPages';
	import { describeReviewSummary, summariseRatings } from '$lib/data/businessProfiles/reviewSummary';
	import { businessesWords } from '$lib/components/businesses/businessesWords';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { profile, reviews, canReview, ownReview } = $derived(data);
	const summary = $derived(describeReviewSummary(summariseRatings(reviews.map(({ rating }) => rating))));
</script>

<svelte:head>
	<title>{profile.tradingName} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[{ label: businessesLabel, href: businessesPath }]} title={profile.tradingName}>
	<p class="text-sm text-ink-subtle">{summary}</p>
	{#if !profile.isPublished}
		<p class="mt-2 text-sm text-ink-subtle">{businessesWords.notPublished}</p>
	{/if}
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<BusinessProfilePanel {profile} />
		{#if canReview}
			<ReviewForm {ownReview} />
		{/if}
	</div>
	<DashboardPanel title={businessesWords.reviewsTitle} count={reviews.length}>
		<ProfileReviewsTable {reviews} />
	</DashboardPanel>
</div>
