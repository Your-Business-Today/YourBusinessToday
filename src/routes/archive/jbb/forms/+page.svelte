<script lang="ts">
	import FormsAwaitingExport from '$lib/components/legacyArchive/jbbForms/FormsAwaitingExport.svelte';
	import FormsReceivedView from '$lib/components/legacyArchive/jbbForms/FormsReceivedView.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, submissions, folders, chip, folderId } = $derived(data);
</script>

<svelte:head>
	<title>Forms — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Forms</PageTitle>
	{#if archive !== null}
		<FormsReceivedView {submissions} {folders} {chip} {folderId} />
	{/if}
	{#if archive === null}
		<FormsAwaitingExport />
	{/if}
</div>
