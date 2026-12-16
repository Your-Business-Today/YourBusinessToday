<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DocumentPagerLinks from './DocumentPagerLinks.svelte';
	import ExtractedData from './ExtractedData.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RevisionHistory from './RevisionHistory.svelte';
	import type { DocumentPage } from '$lib/server/legacyArchives/jbb/documents/documentPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: DocumentPage } = $props();

	const { project } = $derived(page);
</script>

<svelte:head>
	<title>{page.name}: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<DocumentPagerLinks pager={page.pager} registerHref={page.documentsHref} />
	<p class="font-mono text-sm text-ink-subtle">{project.reference} · {project.name}</p>
	<PageTitle size="compact">{page.name}</PageTitle>
	<DashboardPanel>
		<ArchivedLabelledList items={page.facts} />
	</DashboardPanel>
	<RevisionHistory revisions={page.revisions} />
	<ExtractedData extraction={page.extraction} />
</div>
