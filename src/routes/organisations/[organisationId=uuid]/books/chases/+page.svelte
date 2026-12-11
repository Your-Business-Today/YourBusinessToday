<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import ChasesDueTable from '$lib/components/books/ChasesDueTable.svelte';
	import ChasesTable from '$lib/components/books/ChasesTable.svelte';
	import ChaserList from '$lib/components/books/ChaserList.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { Chase, RegisteredChase } from '$lib/data/books/chases/chase';
	import type { ChaserDraft, ListedChaserDraft } from '$lib/data/books/chasers/chaserDraft';
	import { booksCustomerDebtsPathOf } from '$lib/data/books/page/agedDebtPaths';

	let { data, form } = $props();

	const chasesTitle = framePageLabels.chases;
	const { booksOrganisation, register, chasers } = $derived(data);
	const pressMessage = $derived(form?.pressMessage);
	const { due, chases } = $derived(register);
	const customerHrefOf = (customerId: string) => booksCustomerDebtsPathOf(booksOrganisation.id, customerId);
	const customerNameOf = (chase: Chase) => (chase as RegisteredChase).customerName;
	const chaserCustomerOf = (chaser: ChaserDraft) => (chaser as ListedChaserDraft).customerName;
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
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Due to chase today">
		<ChasesDueTable {due} hrefOf={customerHrefOf} />
	</DashboardPanel>
	<DashboardPanel title="Chasers waiting to send">
		<ChaserList {chasers} customerNameOf={chaserCustomerOf} />
	</DashboardPanel>
	<DashboardPanel title="The register">
		<ChasesTable {chases} {customerNameOf} />
	</DashboardPanel>
</div>
