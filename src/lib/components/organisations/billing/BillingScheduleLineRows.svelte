<script lang="ts">
	import BillingScheduleLineRow from './BillingScheduleLineRow.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { blankLineDraft, linesTotal, type BillingLineDraft } from '$lib/data/books/billingLineDraft';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';

	let {
		lines = $bindable(),
		incomeAccounts,
		costCentres,
		legend = 'Lines on each invoice'
	}: { lines: BillingLineDraft[]; incomeAccounts: BillingChoice[]; costCentres: BillingChoice[]; legend?: string } = $props();

	const fewestLines = 1;
	const total = $derived(linesTotal(lines));
	const canRemove = $derived(lines.length > fewestLines);
	const firstIncomeAccountId = $derived(incomeAccounts[0]?.id ?? '');

	function addLine() {
		lines = [...lines, blankLineDraft(firstIncomeAccountId)];
	}

	function removeLine(position: number) {
		lines = lines.filter((_line, index) => index !== position);
	}
</script>

<fieldset class="flex flex-col gap-3">
	<legend class="mb-2 font-display text-sm font-semibold text-ink">{legend}</legend>
	{#each lines as _line, position (position)}
		<BillingScheduleLineRow
			bind:line={lines[position]}
			lineNumber={position + 1}
			{canRemove}
			{incomeAccounts}
			{costCentres}
			onRemove={() => removeLine(position)}
		/>
	{/each}
	<div class="flex items-center justify-between gap-3">
		<Button onclick={addLine}>Add a line</Button>
		<p class="font-display text-sm text-ink">Total {total === null ? 'not yet worked out' : formatPoundsAndPence(total)}</p>
	</div>
</fieldset>
