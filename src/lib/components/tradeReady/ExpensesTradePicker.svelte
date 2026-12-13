<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import FormField from '$lib/components/site/FormField.svelte';
	import { trades, type Trade } from '$lib/data/tradeReady/checklistAnswers';

	let { trade, onPick }: { trade: Trade; onPick: (trade: Trade) => void } = $props();

	const context = tradeReady();
	const { expenses, questions } = $derived(context.wording);
	const { trade: tradeQuestion } = $derived(questions);
	const { choices: tradeChoices } = $derived(tradeQuestion);

	function pick(event: Event & { currentTarget: HTMLSelectElement }): void {
		const { value } = event.currentTarget;
		onPick(value as Trade);
	}
</script>

<FormField label={expenses.tradeLabel}>
	<select id="expense-trade" class="min-h-11" value={trade} onchange={pick}>
		{#each trades as choice (choice)}
			{@const { label } = tradeChoices[choice]}
			<option value={choice}>{label}</option>
		{/each}
	</select>
</FormField>
