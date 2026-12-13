<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { invoiceVatChoices, type InvoiceDraft } from '$lib/data/tradeReady/invoice/invoiceDraft';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { draft }: { draft: InvoiceDraft } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { paper } = $derived(wording);
	const hasVatNumber = $derived(draft.vat !== invoiceVatChoices.none && draft.vatNumber !== '');
</script>

<header class="flex flex-wrap justify-between gap-4">
	<div class="flex flex-col gap-1">
		<h2 class="font-display text-2xl font-medium">{paper.invoice}</h2>
		<p class="whitespace-pre-line"><b>{draft.name}</b><br />{draft.address}</p>
		{#if draft.taxReference !== ''}<p>{paper.taxReference}: {draft.taxReference}</p>{/if}
		{#if hasVatNumber}<p>{paper.vatNumber}: {draft.vatNumber}</p>{/if}
	</div>
	<dl class="grid grid-cols-[auto_auto] gap-x-3 gap-y-1 text-sm">
		<dt class="text-ink-subtle">{paper.number}</dt><dd>{draft.number}</dd>
		<dt class="text-ink-subtle">{paper.date}</dt><dd>{draft.date === '' ? '' : formatShortDate(draft.date)}</dd>
		{#if draft.period !== ''}<dt class="text-ink-subtle">{paper.period}</dt><dd>{draft.period}</dd>{/if}
	</dl>
</header>
<p class="whitespace-pre-line">
	<span class="text-sm text-ink-subtle">{paper.to}</span><br /><b>{draft.contractorName}</b><br />{draft.contractorAddress}
	{#if draft.site !== ''}<br /><span class="text-sm text-ink-subtle">{paper.site}</span> {draft.site}{/if}
</p>
