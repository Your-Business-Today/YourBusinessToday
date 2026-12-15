<script lang="ts">
	import FormsAwaitingExport from '$lib/components/legacyArchive/jbbForms/FormsAwaitingExport.svelte';
	import FormsSentView from '$lib/components/legacyArchive/jbbForms/FormsSentView.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, links, packs } = $derived(data);
</script>

<svelte:head>
	<title>Forms sent out — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Forms</PageTitle>
	{#if archive !== null}
		<FormsSentView {links} {packs} />
	{/if}
	{#if archive === null}
		<FormsAwaitingExport />
	{/if}
</div>
