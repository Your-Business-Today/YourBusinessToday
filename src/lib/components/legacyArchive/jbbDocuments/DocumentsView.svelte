<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RegisterSection from './RegisterSection.svelte';
	import type { DocumentsPage } from '$lib/server/legacyArchives/jbb/documents/documentsPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: DocumentsPage } = $props();

	const { project, folderCounts } = $derived(page);
	const switchWords = $derived(page.isApprovedOnly ? 'Showing approved' : 'All documents');
	const emptyWords = $derived(page.isApprovedOnly ? 'No approved documents yet.' : 'No documents uploaded yet.');
</script>

<svelte:head>
	<title>Documents: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference} · {project.name}</p>
	<div class="flex flex-wrap items-end justify-between gap-3">
		<div>
			<PageTitle size="compact">Document register</PageTitle>
			<p class="flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
				<span>{page.documentCount} documents</span>
				{#if folderCounts.topLevel > 0}<span>· {folderCounts.topLevel} folders</span>{/if}
				{#if folderCounts.subFolders > 0}<span>· {folderCounts.subFolders} sub-folders</span>{/if}
				{#if page.ambiguousCount > 0}<Badge label="{page.ambiguousCount} ambiguous" tone="warning" />{/if}
			</p>
		</div>
		<a href={page.approvedSwitchHref} class="rounded border border-line px-3 py-2 text-sm text-ink-subtle hover:text-ink">{switchWords}</a>
	</div>
	{#if page.sections.length === 0}
		<p class="text-sm text-ink-subtle italic">{emptyWords}</p>
	{:else}
		<DashboardPanel>
			{#each page.sections as section (section.key)}
				<RegisterSection {section} />
			{/each}
		</DashboardPanel>
	{/if}
</div>
