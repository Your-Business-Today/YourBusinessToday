<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { feeBases, feeBasisLabels, leadQuoteLimits as limits } from '$lib/data/leadQuoteRules';
	import type { QuoteChoices, QuoteLineDraft } from '$lib/data/quotes/quoteLineDraft';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import { everyLineVatRate, lineVatRateShortWords, lineVatRateWords } from '$lib/data/vat/lineVatRates';

	let { line = $bindable(), lineNumber, canRemove, choices, onRemove }: {
		line: QuoteLineDraft;
		lineNumber: number;
		canRemove: boolean;
		choices: QuoteChoices;
		onRemove: () => void;
	} = $props();

	const pennyStep = 0.01;
	const oneOffLabel = 'once';
	const { isVatRegistered } = $derived(choices.vat);
	const basisLabelOf = (basis: (typeof feeBases)[number]) => (basis === 'fixed' ? oneOffLabel : feeBasisLabels[basis]);
</script>

{#snippet options(entries: BillingChoice[])}
	{#each entries as entry (entry.id)}
		<option value={entry.id}>{entry.label}</option>
	{/each}
{/snippet}

<fieldset class="grid grid-cols-2 items-end gap-3 border-b border-line pb-4 lg:grid-cols-4">
	<legend class="col-span-full mb-2 text-sm font-medium text-ink">Line {lineNumber}</legend>
	<FormField label="Stage or service" class="col-span-2">
		<input type="text" bind:value={line.name} maxlength={limits.longestLineName} required />
	</FormField>
	<FormField label="When" class="col-span-2">
		<input type="text" bind:value={line.timing} maxlength={limits.longestTiming} />
	</FormField>
	<FormField label="What it delivers" class="col-span-full">
		<textarea bind:value={line.delivers} rows="2" maxlength={limits.longestDelivers}></textarea>
	</FormField>
	<FormField label="Charged">
		<select bind:value={line.feeBasis}>
			{#each feeBases as basis (basis)}
				<option value={basis}>{basisLabelOf(basis)}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Quantity">
		<input type="number" bind:value={line.quantity} min={pennyStep} max={limits.largestQuantity} step={pennyStep} />
	</FormField>
	<FormField label="Unit price">
		<input type="number" bind:value={line.unitPrice} min="0" max={limits.largestFeeAmount} step={pennyStep} />
	</FormField>
	<FormField label="Discount %">
		<input type="number" bind:value={line.discountPercent} min="0" max={limits.largestDiscountPercent} step={pennyStep} />
	</FormField>
	<FormField label="Income account" class="col-span-2 lg:col-span-1">
		<select bind:value={line.incomeAccountId}>
			<option value="">None yet</option>
			{@render options(choices.incomeAccounts)}
		</select>
	</FormField>
	<FormField label="Cost centre" class="col-span-2 lg:col-span-1">
		<select bind:value={line.costCentreId}>
			<option value="">None</option>
			{@render options(choices.costCentres)}
		</select>
	</FormField>
	{#if isVatRegistered}
		<FormField label="VAT">
			<select bind:value={line.vatRate}>
				{#each everyLineVatRate as rate (rate)}
					<option value={rate} title={lineVatRateWords[rate]}>{lineVatRateShortWords[rate]}</option>
				{/each}
			</select>
		</FormField>
	{/if}
	<FormField label="Note on the fee" class="col-span-2">
		<input type="text" bind:value={line.feeNote} maxlength={limits.longestFeeNote} />
	</FormField>
	<Button onclick={onRemove} disabled={!canRemove} label={`Remove line ${lineNumber}`}>Remove</Button>
</fieldset>
