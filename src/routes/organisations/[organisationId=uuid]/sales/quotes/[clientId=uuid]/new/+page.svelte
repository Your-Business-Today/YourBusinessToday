<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import QuoteForm from '$lib/components/quotes/QuoteForm.svelte';
	import { quoteCrumbsFor } from '$lib/components/quotes/quotePaths';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { companyName, clientId, latest, choices, today, salesOrganisation: organisation } = $derived(data);
	const title = $derived(latest === null ? `Write a quote for ${companyName}` : `Version ${latest.version + 1} of the quote for ${companyName}`);
</script>

<svelte:head>
	<title>{title} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={quoteCrumbsFor(organisation, { id: clientId, name: companyName })} {title}>
	<p class="text-sm text-ink-subtle">Filing makes the next numbered version; every version filed before is kept as it was.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel isPadded>
		<QuoteForm {latest} {choices} {today} />
	</DashboardPanel>
</div>
