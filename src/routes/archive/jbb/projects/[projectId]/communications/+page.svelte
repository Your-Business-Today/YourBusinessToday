<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FiledEmailsTable from '$lib/components/legacyArchive/jbbCommunications/FiledEmailsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, pathways, emails } = $derived(data);
</script>

<svelte:head>
	<title>Communications: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Communications</PageTitle>
	<p class="text-sm text-ink-subtle">The emails themselves stayed in the mailbox; this is the portal's record of each one filed to this project's records.</p>
	<DashboardPanel>
		<div class="px-6 pt-2"><TabStrip tabs={pathways.tabs} selectedKey={pathways.selectedKey} /></div>
		<FiledEmailsTable {emails} emptyMessage="No emails were filed to this project's records on this pathway." />
	</DashboardPanel>
</div>
