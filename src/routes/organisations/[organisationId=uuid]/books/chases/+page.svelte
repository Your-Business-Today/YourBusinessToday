<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import ChasesDueTable from '$lib/components/books/ChasesDueTable.svelte';
	import ChasesTable from '$lib/components/books/ChasesTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { Chase, RegisteredChase } from '$lib/data/books/chases/chase';
	import { booksCustomerDebtsPathOf } from '$lib/data/books/page/agedDebtPaths';

	let { data } = $props();

	const chasesTitle = framePageLabels.chases;
	const { booksOrganisation, register } = $derived(data);
	const { due, chases } = $derived(register);
	const customerHrefOf = (customerId: string) => booksCustomerDebtsPathOf(booksOrganisation.id, customerId);
	const customerNameOf = (chase: Chase) => (chase as RegisteredChase).customerName;
</script>

<svelte:head>
	<title>{chasesTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={chasesTitle}>
	<p class="text-sm text-ink-subtle">
		Every chase of {booksOrganisation.name}'s customers, and who is due to chase today: a late invoice not held off chase, never
		chased or whose day to chase again has come. Open a customer to record a chase or hold an invoice.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="Due to chase today">
		<ChasesDueTable {due} hrefOf={customerHrefOf} />
	</DashboardPanel>
	<DashboardPanel title="The register">
		<ChasesTable {chases} {customerNameOf} />
	</DashboardPanel>
</div>
