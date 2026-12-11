<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import RecordApproversTable from '$lib/components/books/RecordApproversTable.svelte';
	import AwaitingApprovalPanel from '$lib/components/books/AwaitingApprovalPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const approvalsTitle = framePageLabels.approvals;
	const { approvers, booksOrganisation, canManageBooks, awaiting, canApprove } = $derived(data);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{approvalsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={approvalsTitle}>
	<p class="text-sm text-ink-subtle">
		Who must approve each kind of {booksOrganisation.name}'s records, so nothing is issued or paid on one person's say. A manager
		chooses here or through the Your Business Today connector.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<AwaitingApprovalPanel {awaiting} organisationId={booksOrganisation.id} {canApprove} />
	<DashboardPanel title="Who approves">
		<RecordApproversTable {approvers} canChoose={canManageBooks} />
	</DashboardPanel>
</div>
