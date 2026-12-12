<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import { invoicePressesOf } from '$lib/data/books/presses/invoicePresses';
	import type { InvoiceDocument } from '$lib/data/books/invoiceDocument';
	import BooksPressButton from './BooksPressButton.svelte';
	import InvoicePaymentForm from './InvoicePaymentForm.svelte';
	import InvoiceSendForm from './InvoiceSendForm.svelte';
	import InvoiceApprovalSection from './InvoiceApprovalSection.svelte';
	import InvoiceRecordPresses from './InvoiceRecordPresses.svelte';
	import { isClearedToIssue } from '$lib/data/books/approvals/approvalStanding';
	import type { InvoiceApprovalOnPage } from '$lib/data/books/approvals/invoiceApprovalOnPage';

	let {
		document,
		pressMessage,
		approval,
		changeHref
	}: { document: InvoiceDocument; pressMessage: string | undefined; approval: InvoiceApprovalOnPage; changeHref: string } = $props();

	let isVoiding = $state(false);
	const customer = $derived(document.customer);
	const presses = $derived(invoicePressesOf(document.status, document.amountPaid));
	const standing = $derived(approval.standing);
	const isCleared = $derived(standing === null || isClearedToIssue(standing));
	const voidWarning = 'A journal dated today reverses its sale; the invoice is kept, marked void.';
	const sectionClasses = 'flex flex-col gap-3 border-t border-line p-6 first:border-t-0';
</script>

<DashboardPanel title="Money in">
	<FlashMessage message={pressMessage} />
	{#if standing !== null}
		<section class={sectionClasses}>
			<InvoiceApprovalSection {standing} canApprove={approval.canApprove} />
		</section>
	{/if}
	{#if presses.canIssue && isCleared}
		<section class={sectionClasses}>
			<p class="text-sm text-ink-subtle">Issuing posts the sale to the ledger; after that the invoice cannot be changed.</p>
			<BooksPressButton action="?/issueInvoice" look="primary" savingLabel="Issuing…">Issue it</BooksPressButton>
		</section>
	{/if}
	{#if presses.canSend}
		<section class={sectionClasses}>
			<h3 class="font-display text-base font-bold text-ink">Send it</h3>
			<InvoiceSendForm customerEmail={customer.email} />
		</section>
	{/if}
	{#if presses.canRecordPayment}
		<section class={sectionClasses}>
			<h3 class="font-display text-base font-bold text-ink">Record money that arrived</h3>
			<InvoicePaymentForm amountOwed={document.amountOwed} />
		</section>
	{/if}
	{#if presses.canVoid}
		<section class={sectionClasses}>
			<div><Button isDestructive onclick={() => (isVoiding = true)}>Void it</Button></div>
		</section>
	{/if}
	{#if presses.canChange || presses.canDelete}
		<section class={sectionClasses}>
			<InvoiceRecordPresses {presses} printedNumber={document.printedNumber} {changeHref} />
		</section>
	{/if}
</DashboardPanel>

<DangerConfirmModal
	bind:isOpen={isVoiding}
	title={`Void invoice ${document.printedNumber}?`}
	description={voidWarning}
	action="?/voidInvoice"
	fields={{}}
	submitLabel="Void it"
	savingLabel="Voiding…"
/>
