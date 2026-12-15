<script lang="ts">
	import BidPackageListTable from '$lib/components/legacyArchive/jbbBidPackages/BidPackageListTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, listings } = $derived(data);
	const packageWord = $derived(listings.length === 1 ? 'package' : 'packages');
</script>

<svelte:head>
	<title>{project.name} bid package invites — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: bid package invites</PageTitle>
	<p class="text-sm text-ink-subtle">Bid packages issued to subcontractors to tender. {listings.length} {packageWord} on this project.</p>
	<BidPackageListTable projectId={project.projectId} {listings} />
</div>
