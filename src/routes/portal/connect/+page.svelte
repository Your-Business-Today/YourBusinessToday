<script lang="ts">
	import PortalClaudeAbilities from '$lib/components/portal/PortalClaudeAbilities.svelte';
	import PortalClaudePlanSteps from '$lib/components/portal/PortalClaudePlanSteps.svelte';
	import PortalNoClaudeYet from '$lib/components/portal/PortalNoClaudeYet.svelte';
	import PortalConnectorAddress from '$lib/components/portal/PortalConnectorAddress.svelte';
	import PortalOnePrompt from '$lib/components/portal/PortalOnePrompt.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { portalHomePath } from '$lib/portal/portalPaths';

	let { data } = $props();

	const visitor = $derived(data.visitor);
	const crumbs = $derived([{ label: visitor.organisationName, href: portalHomePath }]);
</script>

<svelte:head>
	<title>Connect your Claude — {visitor.organisationName} — Client portal</title>
</svelte:head>

<WorkspaceHeader {crumbs} title="Connect your Claude" />

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<PortalConnectorAddress address={data.connectorAddress} />
		<PortalClaudeAbilities />
		<PortalClaudePlanSteps />
		<PortalOnePrompt />
		<PortalNoClaudeYet />
	</div>
</div>
