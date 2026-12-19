<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import ChaseStandingsTable from '$lib/components/books/ChaseStandingsTable.svelte';
	import ChasesTable from '$lib/components/books/ChasesTable.svelte';
	import RecordChaseForm from '$lib/components/books/RecordChaseForm.svelte';
	import ChaserList from '$lib/components/books/ChaserList.svelte';
	import WriteChaserForm from '$lib/components/books/WriteChaserForm.svelte';
	import FiledEmailsSection from '$lib/components/clients/emails/FiledEmailsSection.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { customerStatementPdfPathOf } from '$lib/data/books/page/agedDebtPaths';

	let { data, form } = $props();

	const { booksOrganisation, asAt, customer, debts, standings, chases, chasers, emails, tagging, agedDebtsHref } = $derived(data);
	const { customerName, customerId } = $derived(debts);
	const crumbs = $derived([{ label: framePageLabels.agedDebts, href: agedDebtsHref }]);
	const statementHref = $derived(customerStatementPdfPathOf(booksOrganisation.id, customerId));
	const pressMessage = $derived(form?.pressMessage);
	const hasDebts = $derived(standings.length > 0);
</script>

<svelte:head>
	<title>{customerName} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={customerName}>
	<p class="text-sm text-ink-subtle">
		{formatPoundsAndPence(debts.total)} owed. Every chase is kept against the invoices it covers;
		<a href={statementHref} class="underline" download>their statement</a> downloads as a PDF.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Unpaid invoices">
		<ChaseStandingsTable {standings} />
	</DashboardPanel>
	<DashboardPanel title="Chasers waiting to send">
		<ChaserList {chasers} />
	</DashboardPanel>
	{#if hasDebts}
		<DashboardPanel title="Write a chaser">
			<WriteChaserForm {standings} customerEmail={customer.email} />
		</DashboardPanel>
		<DashboardPanel title="Record a chase">
			<RecordChaseForm {standings} today={asAt} />
		</DashboardPanel>
	{/if}
	<DashboardPanel title="Chases">
		<ChasesTable {chases} />
	</DashboardPanel>
	<FiledEmailsSection {emails} {tagging} />
</div>
