<script lang="ts">
	import { booksInvoicePathOf, booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
	import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';
	import { quoteBillingPlanOf } from '$lib/data/quotes/quoteBillingPlan';
	import type { QuoteBillingOnPage } from '$lib/data/quotes/quoteInvoicing';
	import QuoteRaiseForm from './QuoteRaiseForm.svelte';

	let { billing, organisationId, lines }: { billing: QuoteBillingOnPage; organisationId: string; lines: LeadQuoteLine[] } = $props();

	const { invoicing, isBooksOn, incomeAccounts } = $derived(billing);
	const { needingAccount, notRaised } = $derived(quoteBillingPlanOf(lines, null));
</script>

<section class="flex flex-col gap-3 border-t border-line pt-4" aria-label="Billing">
	<h3 class="font-display text-sm font-semibold text-ink">Billing</h3>
	{#if invoicing !== null}
		<ul class="flex flex-col gap-1 text-sm">
			{#if invoicing.invoiceId !== null}
				<li><a href={booksInvoicePathOf(organisationId, invoicing.invoiceId)} class="text-information hover:underline">Invoice {invoicing.invoiceNumber}</a>, raised from this version</li>
			{/if}
			{#each invoicing.schedules as schedule (schedule.id)}
				<li><a href={booksInvoicesPathOf(organisationId)} class="text-information hover:underline">{schedule.title}</a>, a billing schedule</li>
			{/each}
		</ul>
	{:else if isBooksOn}
		<p class="text-sm text-ink-muted">Its one-off lines become a draft invoice, and its monthly, quarterly or yearly lines a billing schedule each.</p>
		<QuoteRaiseForm {needingAccount} {incomeAccounts} />
	{:else}
		<p class="text-sm text-ink-muted">Switch Books on for this organisation to raise its invoice.</p>
	{/if}
	{#if notRaised.length > 0}
		<p class="text-sm text-ink-subtle">Billed by hand as they come: {notRaised.join(', ')}.</p>
	{/if}
</section>
