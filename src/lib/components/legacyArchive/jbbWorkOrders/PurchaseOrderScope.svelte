<script lang="ts">
	import type { PurchaseOrderView } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';
	import PurchaseOrderTerms from './PurchaseOrderTerms.svelte';

	let { purchaseOrder }: { purchaseOrder: PurchaseOrderView } = $props();

	const { scope, programmeLines, paymentTermsDays, depositSentence } = $derived(purchaseOrder);
	const invoiceRequirements = $derived([
		`Please forward your invoice to accounts@jewelbb.co.uk and projects@jewelbb.co.uk by COB Friday's with a ${paymentTermsDays} day terms`,
		'Invoices to include CIS Breakdown (if necessary)',
		'Correct VAT breakdown (including Reverse Charge if necessary)',
		'In the event that your invoice does not contain the correct info or sent in on time, we will be unable to process it in a timely manner.'
	]);
</script>

<section class="flex flex-col gap-2 border border-line p-4 text-sm text-ink-muted">
	<h3 class="font-semibold text-ink">Scope of Work</h3>
	<PurchaseOrderTerms />
	{#if scope !== ''}
		<h4 class="font-semibold text-ink">Works Order info</h4>
		<p class="whitespace-pre-wrap">{scope}</p>
	{/if}
	{#each programmeLines as line (line)}<p>{line}</p>{/each}
	<p>
		All changes to the contract sum (variations) must be notified in writing, and written approval to be received prior to any additional works
		being completed. Any works completed without written authorisation cannot be charged.
	</p>
	<h4 class="font-semibold text-ink">Invoice and Payment Requirements</h4>
	<ul class="list-disc pl-5">
		{#each invoiceRequirements as requirement (requirement)}<li>{requirement}</li>{/each}
	</ul>
	{#if depositSentence !== ''}<p>{depositSentence}</p>{/if}
	<p>We thank you for your business and look forward to working with you.</p>
	<p class="text-xs">Jewel Bespoke Build Ltd is Incorporated in England with Limited Liability. Registered Company Number: 13752749</p>
</section>
