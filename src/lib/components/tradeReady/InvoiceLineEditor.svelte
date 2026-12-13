<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import FormField from '$lib/components/site/FormField.svelte';
	import { lineKinds, type InvoiceLine, type LineKind } from '$lib/data/tradeReady/invoice/invoiceDraft';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import ChoiceChips from './ChoiceChips.svelte';
	import MoneyField from './MoneyField.svelte';
	import { textLinkClasses } from './tradeReadyStyles';

	let { line, index, canRemove }: { line: InvoiceLine; index: number; canRemove: boolean } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { invoice } = context.device;
	const kindChoices = $derived(Object.values(lineKinds).map((kind): [LineKind, Choice] => [kind, { label: wording.kinds[kind], detail: '' }]));
</script>

<div class="flex flex-col gap-3 border-t border-line pt-4" data-line={index}>
	<FormField label={wording.description}>
		<input id={`line-description-${index}`} autocomplete="off" class="min-h-11" bind:value={() => line.description, (description) => invoice.changeLine(index, { description })} />
	</FormField>
	<ChoiceChips label={wording.type} choices={kindChoices} picked={line.kind} onPick={(kind) => invoice.changeLine(index, { kind })} />
	<MoneyField id={`line-amount-${index}`} label={wording.amount} bind:value={() => line.amount, (amount) => invoice.changeLine(index, { amount })} />
	{#if canRemove}
		<button type="button" class={`${textLinkClasses} self-start`} data-remove-line onclick={() => invoice.removeLine(index)}>{wording.removeLine}</button>
	{/if}
</div>
