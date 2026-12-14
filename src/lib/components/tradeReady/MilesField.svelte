<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import FormField from '$lib/components/site/FormField.svelte';
	import { formatPencePerMile } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import { formatCount } from '$lib/data/tradeReady/tradeReadyFormatting';
	import SourceLine from './SourceLine.svelte';

	const context = tradeReady();
	const { expenses: wording } = $derived(context.wording);
	const { expenses } = context.device;
	const { mileage, verifiedOn } = context.rules;
	const hint = $derived(
		wording.milesHint({
			firstRate: formatPencePerMile(mileage.carOrVanFirstMilesRate),
			firstMiles: formatCount(mileage.carOrVanFirstMiles),
			laterRate: formatPencePerMile(mileage.carOrVanLaterMilesRate)
		})
	);
</script>

<FormField label={wording.milesLabel} {hint}>
	<span class="flex items-center gap-2">
		<input id="expense-miles" bind:value={expenses.miles} type="text" inputmode="numeric" autocomplete="off" class="min-h-11 flex-1 font-mono" />
		<span aria-hidden="true">{wording.milesUnit}</span>
	</span>
</FormField>
<SourceLine sourceUrl={mileage.sourceUrl} checkedOn={verifiedOn} />
