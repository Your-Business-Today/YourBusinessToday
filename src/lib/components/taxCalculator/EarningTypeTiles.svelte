<script lang="ts">
	import type { TaxCalculatorForm } from '$lib/client/taxCalculatorForm.svelte';
	import type { EarningType } from '$lib/data/taxCalculator/takeHomeInputs';
	import EarningTypeIcon from './EarningTypeIcon.svelte';

	let { form }: { form: TaxCalculatorForm } = $props();

	const earningTypeOptions: { earningType: EarningType; label: string; description: string }[] = [
		{ earningType: 'employed', label: 'Employed', description: 'I earn a salary' },
		{ earningType: 'selfEmployed', label: 'Self-employed', description: 'I work for myself' },
		{ earningType: 'both', label: 'A bit of both', description: 'Job + side income' }
	];
</script>

<fieldset class="grid grid-cols-3 gap-2 sm:gap-3">
	<legend class="sr-only">How do you earn?</legend>
	{#each earningTypeOptions as option (option.earningType)}
		<label
			class="group relative flex min-w-0 cursor-pointer flex-col items-start gap-2 rounded-md border border-line
				bg-surface p-3 transition hover:border-line-strong has-[:checked]:border-action has-[:checked]:bg-information-ground
				has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action sm:gap-3 sm:p-4"
		>
			<input
				type="radio"
				name="earning-type"
				class="peer sr-only"
				checked={form.earningType === option.earningType}
				onchange={() => form.chooseEarningType(option.earningType)}
			/>
			<span class="text-ink-subtle group-has-[:checked]:text-action"><EarningTypeIcon earningType={option.earningType} /></span>
			<span class="flex flex-col gap-0.5">
				<span class="font-display text-sm leading-tight font-medium text-ink sm:text-base">{option.label}</span>
				<span class="hidden text-xs text-ink-subtle sm:block md:hidden lg:block">{option.description}</span>
			</span>
			<span
				class="absolute top-3 right-3 size-4 sm:top-4 sm:right-4 rounded-full border border-line-strong group-has-[:checked]:border-action
					group-has-[:checked]:bg-action group-has-[:checked]:shadow-[inset_0_0_0_3px_var(--color-page)]"
				aria-hidden="true"
			></span>
		</label>
	{/each}
</fieldset>
