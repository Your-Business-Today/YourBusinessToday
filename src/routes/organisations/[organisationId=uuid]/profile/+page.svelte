<script lang="ts">
	import BusinessProfileForm from '$lib/components/organisations/businessProfile/BusinessProfileForm.svelte';
	import BusinessProfilePanel from '$lib/components/organisations/businessProfile/BusinessProfilePanel.svelte';
	import BusinessProfilePublishing from '$lib/components/organisations/businessProfile/BusinessProfilePublishing.svelte';
	import ProfileReviewsTable from '$lib/components/businesses/ProfileReviewsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { businessProfileWords } from '$lib/components/organisations/businessProfile/businessProfileWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { profileOrganisation: organisation, profile, reviews, canManage } = $derived(data);
</script>

<svelte:head>
	<title>{businessProfileWords.title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={businessProfileWords.title}>
	<p class="text-sm text-ink-subtle">{businessProfileWords.introduction(organisation.name)}</p>
	{#if canManage && profile !== null}
		<BusinessProfilePublishing isPublished={profile.isPublished} />
	{/if}
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<BusinessProfilePanel {profile} />
		{#if canManage}
			<BusinessProfileForm {profile} />
		{/if}
	</div>
	<DashboardPanel title="Reviews" count={reviews.length}>
		<ProfileReviewsTable {reviews} />
	</DashboardPanel>
</div>
