<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayablesTable from '$lib/components/books/PayablesTable.svelte';
	import BillsAwaitingApprovalPanel from '$lib/components/books/BillsAwaitingApprovalPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const payablesTitle = framePageLabels.payables;
	const { booksOrganisation, payables, canApprove } = $derived(data);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{payablesTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={payablesTitle}>
	<p class="text-sm text-ink-subtle">
		Every bill {booksOrganisation.name} has not yet paid, soonest due first, with the overdue ones marked. The person named for
		bills on the Approvals page approves or holds each one, here or through the Your Business Today connector.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<BillsAwaitingApprovalPanel {payables} {canApprove} />
	<DashboardPanel title="Unpaid bills">
		<PayablesTable {payables} />
	</DashboardPanel>
</div>
