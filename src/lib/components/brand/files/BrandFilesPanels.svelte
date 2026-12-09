<script lang="ts">
	import BrandFileAddForm from './BrandFileAddForm.svelte';
	import BrandFileTable from './BrandFileTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DocumentRow from '$lib/components/projects/documents/DocumentRow.svelte';
	import ReachableDocumentRow from '$lib/components/projects/documents/ReachableDocumentRow.svelte';
	import type { BrandFilesPage } from '$lib/server/brandFiles/loadBrandFileStandings';

	let { files, ownerName, fallbackName = null }: { files: BrandFilesPage; ownerName: string; fallbackName?: string | null } = $props();

	const { slots, ownFiles, fallbackDocuments } = $derived(files);
	const listClasses = 'flex flex-col divide-y divide-line';
</script>

<DashboardPanel title="Brand files, platform by platform">
	<BrandFileTable standings={slots} {fallbackName} />
</DashboardPanel>
<DashboardPanel title="{ownerName}’s brand files" count={ownFiles.length}>
	{#if ownFiles.length === 0}
		<p class="px-5 py-4 text-sm text-ink-muted">None kept yet. Add one with the form, or have your Claude add it through the connector.</p>
	{:else}
		<ul class={listClasses}>
			{#each ownFiles as document (document.id)}
				<DocumentRow {document} />
			{/each}
		</ul>
	{/if}
</DashboardPanel>
{#if fallbackName !== null && fallbackDocuments.length > 0}
	<DashboardPanel title="{fallbackName}’s other brand documents" count={fallbackDocuments.length}>
		<ul class={listClasses}>
			{#each fallbackDocuments as document (document.id)}
				<ReachableDocumentRow {document} />
			{/each}
		</ul>
	</DashboardPanel>
{/if}
<BrandFileAddForm />
