<script lang="ts">
	import BillingScheduleLineRow from './BillingScheduleLineRow.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { blankLineDraft, linesTotal, type BillingLineDraft } from '$lib/data/books/billingLineDraft';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';

	let {
		lines = $bindable(),
		incomeAccounts,
		costCentres,
		vat,
		legend = 'Lines on each invoice',
		offersMinutesLine = false
	}: {
		lines: BillingLineDraft[];
		incomeAccounts: BillingChoice[];
		costCentres: BillingChoice[];
		vat: LineVatChoice;
		legend?: string;
		offersMinutesLine?: boolean;
	} = $props();

	const fewestLines = 1;
	const total = $derived(linesTotal(lines));
	const canRemove = $derived(lines.length > fewestLines);
	const firstIncomeAccountId = $derived(incomeAccounts[0]?.id ?? '');

	function addLine() {
		lines = [...lines, blankLineDraft(firstIncomeAccountId, vat)];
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
			isVatRegistered={vat.isVatRegistered}
			{offersMinutesLine}
			onRemove={() => removeLine(position)}
		/>
	{/each}
	<div class="flex items-center justify-between gap-3">
		<Button onclick={addLine}>Add a line</Button>
		{#if total === null}
			<p class="font-display text-sm text-ink">Total not yet worked out</p>
		{:else if vat.isVatRegistered}
			<p class="font-display text-sm text-ink">
				Before VAT {formatPoundsAndPence(total.net)}, VAT {formatPoundsAndPence(total.vat)}, total {formatPoundsAndPence(total.gross)}
			</p>
		{:else}
			<p class="font-display text-sm text-ink">Total {formatPoundsAndPence(total.gross)}</p>
		{/if}
	</div>
</fieldset>
