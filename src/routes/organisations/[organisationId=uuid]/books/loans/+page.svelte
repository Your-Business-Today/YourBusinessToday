<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import LoansTable from '$lib/components/books/LoansTable.svelte';
	import LoanStatementModal from '$lib/components/books/LoanStatementModal.svelte';
	import OpenLoanAccountModal from '$lib/components/books/OpenLoanAccountModal.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { describeLoansStanding, type LoanRow } from '$lib/data/books/page/loanRows';

	let { data, form } = $props();

	const loansTitle = framePageLabels.loans;
	const { loans, booksOrganisation } = $derived(data);
	let openedLoanId: string | null = $state(null);
	const openedLoan = $derived(loans.find((loan) => loan.id === openedLoanId) ?? null);
	let isStatementOpen = $state(false);
	let isOpeningAccount = $state(false);
	const pressMessage = $derived(form?.pressMessage);

	function openStatement(loan: LoanRow) {
		openedLoanId = loan.id;
		isStatementOpen = true;
	}
</script>

<svelte:head>
	<title>{loansTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={loansTitle}>
	{#snippet actions()}
		<Button look="primary" onclick={() => (isOpeningAccount = true)}>Open a loan account</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">{describeLoansStanding(loans)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Loan accounts" count={loans.length}>
		<LoansTable {loans} onOpen={openStatement} />
	</DashboardPanel>
</div>

{#if openedLoan !== null}
	<LoanStatementModal loan={openedLoan} bind:isOpen={isStatementOpen} />
{/if}

<OpenLoanAccountModal bind:isOpen={isOpeningAccount} />
