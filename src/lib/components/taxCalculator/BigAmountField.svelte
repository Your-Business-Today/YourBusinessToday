<script lang="ts">
	import StatusIcon from '$lib/components/site/StatusIcon.svelte';
	import type { PeriodAmount } from '$lib/client/periodAmount.svelte';
	import { amountPeriodOptions, amountPeriods } from '$lib/data/taxCalculator/amountPeriods';
	import { formatMoney, formatWholePounds } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import { fieldLabelClasses, helperTextClasses } from './calculatorStyles';

	let {
		id,
		label,
		helperText,
		suffix,
		periodAmount,
		sliderMaximum
	}: {
		id: string;
		label: string;
		helperText: string;
		suffix: string;
		periodAmount: PeriodAmount;
		sliderMaximum: number;
	} = $props();

	const sliderStep = 500;
	const sliderValue = $derived(Math.min(periodAmount.annualAmount, sliderMaximum));
	const errorId = $derived(`${id}-error`);

	function setAnnualAmountFromSlider(event: Event & { currentTarget: HTMLInputElement }): void {
		const slider = event.currentTarget;
		periodAmount.setAnnualAmount(Number(slider.value));
	}
</script>

<div class="flex flex-col gap-3">
	<div class="flex items-center justify-between gap-3">
		<label for={id} class={fieldLabelClasses}>{label}</label>
		<select bind:value={periodAmount.period} aria-label={`${label} — how often`} class="rounded bg-transparent px-2 py-1 text-sm text-ink-muted outline-none focus:text-ink">
			{#each amountPeriodOptions as option (option.period)}
				<option value={option.period} class="bg-surface">{option.label}</option>
			{/each}
		</select>
	</div>
	<div class="flex items-center gap-3 rounded-md border border-line bg-page px-5 transition ">
		<span class="font-display text-2xl text-ink-subtle" aria-hidden="true">£</span>
		<input
			{id}
			type="number"
			min="0"
			step="0.01"
			inputmode="decimal"
			placeholder="0"
			bind:value={periodAmount.amount}
			aria-invalid={periodAmount.errorMessage !== null}
			aria-describedby={periodAmount.errorMessage ? errorId : undefined}
			class="min-h-16 w-full min-w-0 bg-transparent font-display text-3xl font-medium text-ink outline-none sm:text-4xl"
		/>
		<span class="hidden shrink-0 text-xs text-ink-subtle sm:block">{suffix}</span>
	</div>
	<input
		type="range"
		min="0"
		max={sliderMaximum}
		step={sliderStep}
		value={sliderValue}
		oninput={setAnnualAmountFromSlider}
		aria-label={`${label} per year`}
		class="w-full cursor-pointer accent-action"
	/>
	<div class="flex justify-between font-mono text-xs text-ink-subtle">
		<span>£0</span><span>{formatWholePounds(sliderMaximum / 2)}</span><span>{formatWholePounds(sliderMaximum)}+</span>
	</div>
	{#if periodAmount.period !== amountPeriods.annual && periodAmount.hasAmount}
		<p class="font-mono text-xs text-positive">= {formatMoney(periodAmount.annualAmount)} a year</p>
	{/if}
	<p class={helperTextClasses}>{helperText}</p>
	{#if periodAmount.errorMessage}
		<p id={errorId} class="flex items-start gap-2 text-sm text-negative"><StatusIcon kind="error" class="mt-0.5 h-4 w-4" />{periodAmount.errorMessage}</p>
	{/if}
</div>
