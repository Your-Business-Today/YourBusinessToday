<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { moneyColumnLimits } from '$lib/data/books/moneyColumn';
	import { pennyStep } from './billingFormChoices';
	import type { BillingLineDraft } from '$lib/data/books/billingLineDraft';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import { everyBooksVatRate, lineVatRateShortWords, lineVatRateWords } from '$lib/data/vat/lineVatRates';

	let {
		line = $bindable(),
		lineNumber,
		canRemove,
		incomeAccounts,
		costCentres,
		isVatRegistered,
		offersMinutesLine,
		onRemove
	}: {
		line: BillingLineDraft;
		lineNumber: number;
		canRemove: boolean;
		incomeAccounts: BillingChoice[];
		costCentres: BillingChoice[];
		isVatRegistered: boolean;
		offersMinutesLine: boolean;
		onRemove: () => void;
	} = $props();

	const { largest } = moneyColumnLimits;
	const rowClasses = 'grid grid-cols-2 items-end gap-3 border-b border-line pb-3';
	const columnsWithVat = 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(6.5rem,1fr)_auto]';
	const columnsWithoutVat = 'lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_auto]';
</script>

{#snippet choices(options: BillingChoice[])}
	{#each options as option (option.id)}
		<option value={option.id}>{option.label}</option>
	{/each}
{/snippet}

<div class={[rowClasses, isVatRegistered ? columnsWithVat : columnsWithoutVat]}>
	<FormField label="What" class={isVatRegistered ? 'col-span-full' : 'col-span-2 lg:col-span-1'}>
		<input type="text" bind:value={line.description} required />
	</FormField>
	<FormField label="Quantity">
		<input type="number" bind:value={line.quantity} min={pennyStep} max={largest} step={pennyStep} required />
	</FormField>
	<FormField label="Price">
		<input type="number" bind:value={line.unitPrice} min={-largest} max={largest} step={pennyStep} required />
	</FormField>
	<FormField label="Income account">
		<select bind:value={line.incomeAccountId} required>{@render choices(incomeAccounts)}</select>
	</FormField>
	<FormField label="Cost centre">
		<select bind:value={line.costCentreId}>
			<option value="">None</option>
			{@render choices(costCentres)}
		</select>
	</FormField>
	{#if isVatRegistered}
		<FormField label="VAT">
			<select bind:value={line.vatRate}>
				{#each everyBooksVatRate as rate (rate)}
					<option value={rate} title={lineVatRateWords[rate]}>{lineVatRateShortWords[rate]}</option>
				{/each}
			</select>
		</FormField>
	{/if}
	{#if offersMinutesLine}
		<label class="col-span-full flex items-center gap-2 text-sm text-ink">
			<input type="checkbox" bind:checked={line.buysReceptionistMinutes} />
			Buys receptionist minutes: the quantity is the minutes each invoice adds to the balance, and the price is per minute.
		</label>
	{/if}
	<Button onclick={onRemove} disabled={!canRemove} label={`Remove line ${lineNumber}`}>Remove</Button>
</div>
