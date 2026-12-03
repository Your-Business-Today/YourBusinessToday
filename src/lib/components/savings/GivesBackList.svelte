<script lang="ts">
	import SavingsFigure from './SavingsFigure.svelte';
	import type { FigureFormat } from '$lib/data/savings/savingsFormat';
	import type { Figure } from '$lib/data/savings/figure';
	import type { SavingsScreen } from '$lib/data/savings/savingsScreen';

	let { screen }: { screen: SavingsScreen } = $props();

	type Line = { label: string; figure: Figure; format: FigureFormat };

	const lines: Line[] = $derived([
		{ label: 'Hours given back a year', figure: screen.hoursBackAYear, format: 'hours' },
		{ label: 'What an hour of that work costs', figure: screen.hourlyCost, format: 'poundsAnHour' },
		{ label: 'Yearly value of the hours', figure: screen.yearlyValue, format: 'pounds' },
		{ label: 'Subscriptions replaced, a year', figure: screen.subscriptionsReplaced, format: 'pounds' },
		{ label: "Your Business Today's fee, a year", figure: screen.ybtFee, format: 'pounds' },
		{ label: 'Net a year, after the fee', figure: screen.net, format: 'pounds' }
	]);
</script>

<ul class="flex flex-col divide-y divide-hairline">
	{#each lines as line (line.label)}
		<li class="py-3"><SavingsFigure label={line.label} figure={line.figure} format={line.format} /></li>
	{/each}
</ul>
<p class="mt-3 text-sm text-chalk/50">Open any figure to see the answers and assumptions it is worked out from. * marks a figure that rests on an assumption.</p>
