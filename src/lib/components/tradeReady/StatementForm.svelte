<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import type { StatementEntry } from '$lib/data/tradeReady/statements/statementEntry';
	import { isWorthSaving } from '$lib/data/tradeReady/statements/statementLog';
	import type { TaxMonth } from '$lib/data/tradeReady/statements/taxMonths';
	import MoneyField from './MoneyField.svelte';
	import { panelClasses } from './tradeReadyStyles';

	let { months, contractors, startingMonth }: { months: TaxMonth[]; contractors: string[]; startingMonth: number } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { statements } = context.device;
	const blank = (): StatementEntry => ({ contractor: '', taxMonth: startingMonth, gross: '', materials: '', cis: '' });
	let entry = $state(blank());
	let isMissingSomething = $state(false);

	function save(): void {
		isMissingSomething = !isWorthSaving(entry);
		if (isMissingSomething) return;
		statements.log({ ...entry, contractor: entry.contractor.trim() });
		entry = { ...blank(), taxMonth: entry.taxMonth };
	}
</script>

<section class={panelClasses} aria-label={wording.addHeading}>
	<h2 class="font-display text-xl font-medium">{wording.addHeading}</h2>
	<form class="flex flex-col gap-5" onsubmit={(event) => event.preventDefault()} novalidate>
		<FormField label={wording.contractor}>
			<input id="statement-contractor" list="statement-contractors" autocomplete="off" class="min-h-11" bind:value={entry.contractor} />
		</FormField>
		<datalist id="statement-contractors">
			{#each contractors as contractor (contractor)}<option value={contractor}></option>{/each}
		</datalist>
		<FormField label={wording.taxMonth}>
			<select id="statement-month" class="min-h-11" bind:value={entry.taxMonth}>
				{#each months as month (month.index)}<option value={month.index}>{wording.monthTo(month.endsOn)}</option>{/each}
			</select>
		</FormField>
		<MoneyField id="statement-gross" label={wording.gross} hint={wording.grossHint} bind:value={entry.gross} />
		<MoneyField id="statement-materials" label={wording.materials} hint={wording.materialsHint} bind:value={entry.materials} />
		<MoneyField id="statement-cis" label={wording.cis} bind:value={entry.cis} />
		{#if isMissingSomething}<p class="text-sm font-medium text-negative" data-statement-error>{wording.needed}</p>{/if}
		<Button look="primary" size="large" onclick={save}>{wording.save}</Button>
	</form>
</section>
