<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import HeaderFacts from '$lib/components/workspace/HeaderFacts.svelte';
	import PortalProjectList from '$lib/components/portal/PortalProjectList.svelte';
	import PortalVisitorCard from '$lib/components/portal/PortalVisitorCard.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { clientSavingsWords } from '$lib/components/portal/leadView/clientSavingsWords';
	import { newsTitle } from '$lib/components/news/newsPageWords';
	import { portalBrainPath, portalConnectPath, portalNewsPath, portalPeoplePath, portalWorkflowMapPath } from '$lib/portal/portalPaths';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const visitor = $derived(data.visitor);
	const peopleFacts = $derived(
		visitor.isAdministrator ? [{ label: 'People', href: portalPeoplePath }] : []
	);
	const connectFact = { label: 'Connect your Claude', href: portalConnectPath };
	const workflowMapFact = { label: 'Your workflow map', href: portalWorkflowMapPath };
	const brainFact = { label: 'Your business brain', href: portalBrainPath };
	const savingsLink = { label: clientSavingsWords.homeLabel, href: `${portalWorkflowMapPath}#${clientSavingsWords.anchor}` };
	const savingsFacts = $derived(data.hasSavings ? [savingsLink] : []);
	const newsFacts = $derived(data.hasNews ? [{ label: newsTitle, href: portalNewsPath }] : []);
	const headerFacts = $derived([{ label: 'Client portal' }, brainFact, workflowMapFact, ...savingsFacts, ...newsFacts, connectFact, ...peopleFacts]);
</script>

<svelte:head>
	<title>{visitor.organisationName} — Client portal</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={visitor.organisationName}>
	<HeaderFacts facts={headerFacts} />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<PortalProjectList projects={data.projects} />
		<DashboardPanel title="Signed in as">
			<PortalVisitorCard {visitor} />
		</DashboardPanel>
	</div>
</div>
