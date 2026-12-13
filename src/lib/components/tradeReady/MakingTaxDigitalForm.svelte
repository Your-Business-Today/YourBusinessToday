<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { makingTaxDigitalStages } from '$lib/data/tradeReady/makingTaxDigitalStages';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import ChoiceChips from './ChoiceChips.svelte';
	import MoneyField from './MoneyField.svelte';

	let { taxYear }: { taxYear: string } = $props();

	const context = tradeReady();
	const { makingTaxDigital: wording } = $derived(context.wording);
	const { makingTaxDigital } = context.device;
	const yearChoices = makingTaxDigitalStages.map(({ measuredOnTaxYear }): [string, Choice] => [measuredOnTaxYear, { label: measuredOnTaxYear, detail: '' }]);
</script>

<form class="flex flex-col gap-5" onsubmit={(event) => event.preventDefault()} novalidate>
	<MoneyField id="mtd-turnover" label={wording.turnoverLabel} hint={wording.turnoverHint} bind:value={makingTaxDigital.turnover} />
	<MoneyField id="mtd-rent" label={wording.rentLabel} hint={wording.rentHint} bind:value={makingTaxDigital.rent} />
	<ChoiceChips
		label={wording.taxYearLabel}
		hint={wording.taxYearHint}
		choices={yearChoices}
		picked={taxYear}
		onPick={(picked) => (makingTaxDigital.taxYear = picked)}
	/>
</form>
