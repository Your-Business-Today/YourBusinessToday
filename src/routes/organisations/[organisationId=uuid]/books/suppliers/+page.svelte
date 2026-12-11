<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import AddSupplierModal from '$lib/components/books/AddSupplierModal.svelte';
	import SuppliersTable from '$lib/components/books/SuppliersTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const suppliersTitle = framePageLabels.suppliers;
	const { suppliers, booksOrganisation } = $derived(data);
	const pressMessage = $derived(form?.pressMessage);
	let isAdding = $state(false);
</script>

<svelte:head>
	<title>{suppliersTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={suppliersTitle}>
	{#snippet actions()}
		<Button look="primary" onclick={() => (isAdding = true)}>Add a supplier</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">Everyone {booksOrganisation.name} buys from, with the bills kept against each and what is still owed.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel>
		<SuppliersTable {suppliers} organisationId={booksOrganisation.id} />
	</DashboardPanel>
</div>

<AddSupplierModal bind:isOpen={isAdding} />
