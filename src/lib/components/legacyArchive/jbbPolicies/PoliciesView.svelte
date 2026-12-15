<script lang="ts">
	import ArchiveNotArrived from '../jbbStock/ArchiveNotArrived.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PoliciesTable from './PoliciesTable.svelte';
	import type { PoliciesPage } from '$lib/server/legacyArchives/jbb/policies/policiesPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page, hasArrived }: { page: PoliciesPage; hasArrived: boolean } = $props();
</script>

<svelte:head>
	<title>Policies & sign-off — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Policies & sign-off</PageTitle>
	{#if hasArrived}
		<p class="text-sm text-ink-subtle">
			Documents that needed everyone's signature: NDAs, staff policies, H&S. Signing recorded the typed name and the time against the exact
			revision read, on a portal login or by form link. Open a revision to see its declaration and who signed it.
		</p>
		<DashboardPanel>
			<PoliciesTable policies={page.policies} openedId={page.openedId} fileIds={page.fileIds} />
		</DashboardPanel>
	{/if}
	{#if !hasArrived}
		<ArchiveNotArrived message="Once it is taken in, every published policy and who signed it are listed here." />
	{/if}
</div>
