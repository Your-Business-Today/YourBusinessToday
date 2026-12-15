<script lang="ts">
	import type { KeptRow } from '$lib/legacyArchives/jbb/financials/financialsExport';
	import type { CashflowStatement } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowStatement';
	import { profitMoneyOf } from '$lib/legacyArchives/jbb/finance/profit/profitDisplay';
	import {
		cashAllocatedNoteOf,
		leftToClaimNotesOf,
		outgoingOf,
		owedToneOf,
		partPaidNotesOf,
		unallocatedWarningOf,
		workOrdersNoteOf
	} from '$lib/legacyArchives/jbb/finance/cashflow/statementLines';
	import CashflowLine from './CashflowLine.svelte';
	import CompletionLines from './CompletionLines.svelte';
	import UnpaidBillsDetails from './UnpaidBillsDetails.svelte';

	let { statement, retentionTerms }: { statement: CashflowStatement; retentionTerms: KeptRow | null } = $props();

	const { claim, costs } = $derived(statement);
	const warning = $derived(unallocatedWarningOf(costs));
</script>

<section class="rounded-md border border-line bg-raised">
	<CashflowLine label="Project claim" figure={profitMoneyOf(claim.projectClaim)} notes={['The full value of the works as currently valued']} isHeadline />
	<CashflowLine label="Cash allocated" figure={outgoingOf(claim.cashAllocated)} notes={[cashAllocatedNoteOf(claim)]} />
	<CashflowLine label="Left to claim" figure={profitMoneyOf(claim.leftToClaim)} notes={leftToClaimNotesOf(claim)} isTotal />
	<CashflowLine
		label="Cost centre drawdowns"
		figure={outgoingOf(costs.drawdown)}
		notes={['Budget still expected to be spent, on top of orders and bills — overspends counted separately below']}
	/>
	<CashflowLine label="Uninvoiced work orders" figure={outgoingOf(costs.workOrdersLeftToInvoice)} notes={[workOrdersNoteOf(costs)]} />
	<CashflowLine
		label="Unpaid Xero purchase invoices"
		figure={outgoingOf(costs.billsUnpaid)}
		tone={owedToneOf(costs.billsUnpaid)}
		notes={partPaidNotesOf(costs)}
	>
		{#if warning !== null}
			<p class="text-xs text-negative">{warning}</p>
		{/if}
		<UnpaidBillsDetails {costs} />
	</CashflowLine>
	<CompletionLines {statement} {retentionTerms} />
</section>
