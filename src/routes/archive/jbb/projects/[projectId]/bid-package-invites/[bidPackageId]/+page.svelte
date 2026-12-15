<script lang="ts">
	import BidPackageApproachesTable from '$lib/components/legacyArchive/jbbBidPackages/BidPackageApproachesTable.svelte';
	import BidPackageLineGroups from '$lib/components/legacyArchive/jbbBidPackages/BidPackageLineGroups.svelte';
	import BidPackageSummary from '$lib/components/legacyArchive/jbbBidPackages/BidPackageSummary.svelte';
	import BidPackageTenderTable from '$lib/components/legacyArchive/jbbBidPackages/BidPackageTenderTable.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { bidPackagesHrefOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageLinks';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, detail } = $derived(data);
	const { bidPackage, lineGroups, tender } = $derived(detail);
</script>

<svelte:head>
	<title>{bidPackage.reference} {bidPackage.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a class="text-sm text-ink-subtle hover:text-ink" href={bidPackagesHrefOf(project.projectId)}>Bid package invites</a>
	<p class="font-mono text-sm text-ink-subtle">{project.reference} · {bidPackage.reference}</p>
	<PageTitle size="compact">{bidPackage.title}</PageTitle>
	<div class="flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
		<Badge label={bidPackage.status} />
		{#if bidPackage.trade !== ''}<span>{bidPackage.trade}</span>{/if}
	</div>
	<BidPackageSummary {detail} />
	<BidPackageLineGroups {lineGroups} />
	<BidPackageTenderTable invited={tender.invited} />
	<BidPackageApproachesTable approaches={tender.approaches} />
</div>
