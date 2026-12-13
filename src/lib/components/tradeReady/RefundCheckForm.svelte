<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { deductionChoices, type DeductionChoice } from '$lib/data/tradeReady/deductionChoices';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import ChoiceChips from './ChoiceChips.svelte';
	import MoneyField from './MoneyField.svelte';
	import { textLinkClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { refund } = $derived(context.wording);
	const { device } = context;
	const choiceOrder = Object.values(deductionChoices);
	const rateChoices = $derived(choiceOrder.map((choice): [DeductionChoice, Choice] => [choice, refund.rateChoices[choice]]));

	function toggleExactDeducted(): void {
		device.isUsingExactDeducted = !device.isUsingExactDeducted;
	}
</script>

<form class="flex flex-col gap-5" onsubmit={(event) => event.preventDefault()} novalidate>
	<MoneyField id="paid" label={refund.paidLabel} hint={refund.paidHint} bind:value={device.paid} />
	<ChoiceChips
		label={refund.rateLabel}
		choices={rateChoices}
		picked={device.deductionChoice}
		onPick={(choice) => (device.deductionChoice = choice)}
	/>
	<button type="button" class={`${textLinkClasses} self-start`} aria-expanded={device.isUsingExactDeducted} onclick={toggleExactDeducted}>
		{refund.exactToggle}
	</button>
	{#if device.isUsingExactDeducted}
		<MoneyField id="exact" label={refund.exactLabel} bind:value={device.exactDeducted} />
	{/if}
	<MoneyField id="costs" label={refund.costsLabel} hint={refund.costsHint} bind:value={device.workCosts} />
</form>
