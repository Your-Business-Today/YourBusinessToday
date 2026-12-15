<script lang="ts">
	import ClientExportPrompt from '$lib/components/portal/clientExport/ClientExportPrompt.svelte';
	import ClientExportSendForm from '$lib/components/portal/clientExport/ClientExportSendForm.svelte';
	import ClientExportsSentTable from '$lib/components/portal/clientExport/ClientExportsSentTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { clientExportWords as words } from '$lib/data/clientExport/clientExportWords';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { portalConnectPath, portalHomePath } from '$lib/portal/portalPaths';

	let { data } = $props();

	const { visitor, exports } = $derived(data);
	const { hold, sent } = $derived(exports);
	const crumbs = $derived([{ label: visitor.organisationName, href: portalHomePath }]);
</script>

<svelte:head>
	<title>{words.title} — {visitor.organisationName} — Client portal</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={words.title}>
	<p class="text-sm text-ink-subtle">{words.introduction}</p>
	<p class="text-sm"><a href={portalConnectPath} class="text-ink underline">{words.connectInstead}</a></p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<ClientExportPrompt />
		<div class="flex min-w-0 flex-col gap-4">
			<DashboardPanel title={words.sendTitle}>
				{#if hold === null}
					<p class="px-4 pt-4 text-sm text-ink-muted">{words.sendNote}</p>
					<ClientExportSendForm />
				{:else}
					<p class="px-4 py-4 text-sm text-ink-muted">{hold}</p>
				{/if}
			</DashboardPanel>
			<DashboardPanel title={words.sentTitle} count={sent.length}>
				<ClientExportsSentTable files={sent} />
			</DashboardPanel>
		</div>
	</div>
</div>
