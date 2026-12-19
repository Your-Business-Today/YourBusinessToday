<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import MailboxNameForm from '$lib/components/organisations/mailboxes/MailboxNameForm.svelte';
	import MailHandlePanel from '$lib/components/organisations/mailboxes/MailHandlePanel.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Mailboxes';
	const { organisation, mailboxes, mailHandle, sendingToday, canManage, isStaff } = $derived(data);
	const columns = [
		{ key: 'mailbox', label: 'Mailbox' },
		{ key: 'namedAt', label: 'Named', isWideOnly: true }
	];
	const emptyMessage = 'No mailbox is named for triage yet.';
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	<p class="text-sm text-ink-subtle">
		The inboxes {organisation.name}’s Claude triages. Run “Triage &lt;mailbox&gt; with Your Business Today” and each email is filed under
		{organisation.name}’s own customer, supplier or lead, or raised as a task or to-do, and never decided twice.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<MailHandlePanel organisationName={organisation.name} {mailHandle} {sendingToday} {canManage} {isStaff} />
		<DashboardPanel count={mailboxes.length}>
			<RecordsTable label={title} {columns} rows={mailboxes} keyOf={(held) => held.id} {emptyMessage} isCardsOnPhone>
				{#snippet cells(held)}
					<RecordsCell label="Mailbox">{held.mailbox}</RecordsCell>
					<RecordsCell label="Named" isWideOnly>{formatBritishDate(held.namedAt)}</RecordsCell>
				{/snippet}
			</RecordsTable>
		</DashboardPanel>
		{#if canManage}
			<MailboxNameForm />
		{/if}
	</div>
</div>
