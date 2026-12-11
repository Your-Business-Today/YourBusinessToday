<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { pennyStep } from '$lib/components/organisations/billing/billingFormChoices';
	import { CashflowItemLimits, cashflowDirectionLabels, cashflowRepeatLabels, type CashflowItemSettings } from '$lib/data/books/cashflow/cashflowItem';

	let { settings }: { settings: CashflowItemSettings | null } = $props();

	const { longestTitle, longestNotes } = CashflowItemLimits;
	const noneYet = '';
	const shown = $derived({
		title: settings?.title ?? noneYet,
		direction: settings?.direction ?? noneYet,
		amount: settings?.amount ?? noneYet,
		repeats: settings?.repeats ?? noneYet,
		firstMonth: settings?.firstMonth ?? noneYet,
		lastMonth: settings?.lastMonth ?? noneYet,
		notes: settings?.notes ?? noneYet
	});
</script>

<div class="grid gap-4 md:grid-cols-2">
	<FormField label="What the money is" hint="Such as Hosting or Repayment to Jeremy." class="md:col-span-2">
		<input type="text" name="title" required maxlength={longestTitle} value={shown.title} />
	</FormField>
	<FormField label="In or out">
		<select name="direction" required value={shown.direction}>
			<option value="" disabled>Pick which way</option>
			{#each Object.entries(cashflowDirectionLabels) as [direction, label] (direction)}
				<option value={direction}>{label}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Amount each time" hint="In pounds, as the directors gave it.">
		<input type="number" name="amount" required min={pennyStep} step={pennyStep} value={shown.amount} />
	</FormField>
	<FormField label="How often">
		<select name="repeats" required value={shown.repeats}>
			<option value="" disabled>Pick how often</option>
			{#each Object.entries(cashflowRepeatLabels) as [repeats, label] (repeats)}
				<option value={repeats}>{label}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="First month">
		<input type="month" name="firstMonth" required value={shown.firstMonth} />
	</FormField>
	<FormField label="Last month" hint="Leave empty while it carries on." class="md:col-span-2">
		<input type="month" name="lastMonth" value={shown.lastMonth} />
	</FormField>
	<FormField label="Notes for the directors" class="md:col-span-2">
		<textarea name="notes" rows="2" maxlength={longestNotes}>{shown.notes}</textarea>
	</FormField>
</div>
