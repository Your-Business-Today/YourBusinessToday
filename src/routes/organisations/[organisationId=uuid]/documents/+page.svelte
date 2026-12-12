<script lang="ts">
	import ClientDocumentList from '$lib/components/admin/documents/ClientDocumentList.svelte';
	import DocumentAddForm from '$lib/components/projects/documents/DocumentAddForm.svelte';
	import DocumentShelf from '$lib/components/projects/documents/DocumentShelf.svelte';
	import ReachableDocuments from '$lib/components/projects/documents/ReachableDocuments.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const documentsTitle = 'Documents';
	const contractTemplatesHeading = 'Contract templates';
	const contractTemplatesDescription = 'The contract stack a client signs, to read online or download as Word and fill in.';
	const { pageOwner, documents, holdings, contractTemplates } = $derived(data);
	const ownerName = $derived(pageOwner.name);
	const owner = $derived(pageOwner.owner);
	const positionsAddress = $derived(`/organisations/${owner.id}/documents/positions`);
</script>

<svelte:head>
	<title>{documentsTitle} — {ownerName} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={documentsTitle}>
	{#snippet actions()}
		<a href={positionsAddress} class={quietButtonClasses}>Contract positions</a>
	{/snippet}
	<p class="text-sm text-ink-subtle">
		{ownerName}’s own documents, outputs first, then every other organisation’s and project’s you can reach. Every change is kept as a version,
		and your Claude can ask someone on the team for their input.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<DocumentShelf {documents} {ownerName} />
		<DocumentAddForm />
	</div>
	<ReachableDocuments {holdings} />
	{#if contractTemplates.length > 0}
		<ClientDocumentList heading={contractTemplatesHeading} description={contractTemplatesDescription} entries={contractTemplates} />
	{/if}
</div>
