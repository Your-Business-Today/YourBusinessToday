<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import SupplierBillsTable from '$lib/components/books/SupplierBillsTable.svelte';
	import SupplierSettingsForm from '$lib/components/books/SupplierSettingsForm.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { supplierGroupLabels } from '$lib/data/books/suppliers/supplierRules';

	let { data, form } = $props();

	const { supplier, suppliersHref, booksOrganisation } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.suppliers, href: suppliersHref }]);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{supplier.name} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={supplier.name}>
	<p class="text-sm text-ink-subtle">{supplierGroupLabels[supplier.group]}: {formatPoundsAndPence(supplier.owed)} still owed.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Bills">
		<SupplierBillsTable bills={supplier.bills} />
	</DashboardPanel>
	<DashboardPanel title="Group and email">
		<SupplierSettingsForm {supplier} />
	</DashboardPanel>
</div>
