<script lang="ts">
	import FormsAwaitingExport from '$lib/components/legacyArchive/jbbForms/FormsAwaitingExport.svelte';
	import FormsFoldersView from '$lib/components/legacyArchive/jbbForms/FormsFoldersView.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, folders } = $derived(data);
</script>

<svelte:head>
	<title>Form folders — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Forms</PageTitle>
	{#if archive !== null}
		<FormsFoldersView {folders} />
	{/if}
	{#if archive === null}
		<FormsAwaitingExport />
	{/if}
</div>
