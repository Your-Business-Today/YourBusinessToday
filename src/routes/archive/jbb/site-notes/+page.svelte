<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SiteNotesTable from '$lib/components/legacyArchive/jbbProgress/SiteNotesTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { siteNotesSummaryOf } from '$lib/legacyArchives/jbb/progress/siteNotes';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, siteNotes } = $derived(data);
</script>

<svelte:head>
	<title>Site notes — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Site notes</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{siteNotesSummaryOf(siteNotes)}</p>
		<DashboardPanel>
			<SiteNotesTable {siteNotes} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every day's site notes the portal kept are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
