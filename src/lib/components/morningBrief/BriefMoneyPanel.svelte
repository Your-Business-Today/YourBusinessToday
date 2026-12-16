<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import BriefMoneyTable from './BriefMoneyTable.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { weekInWords } from './morningBriefWords';
	import type { BriefMoney } from '$lib/data/morningBrief/morningBrief';

	let { money }: { money: BriefMoney } = $props();

	const week = $derived(weekInWords(money.weekOf, money.weekEnds));
	const cashTone = $derived(money.cashAtBank < 0 ? 'attention' : 'plain');
</script>

<DashboardPanel title={briefHeadings.money}>
	<div class="grid gap-3 p-6 sm:grid-cols-3">
		<StatTile label={briefHeadings.cashAtBank} value={formatPoundsAndPence(money.cashAtBank)} tone={cashTone} />
		<StatTile label={briefHeadings.dueIn} value={formatPoundsAndPence(money.totalIn)} caption={week} tone="go" />
		<StatTile label={briefHeadings.dueOut} value={formatPoundsAndPence(money.totalOut)} caption={week} />
	</div>
	<BriefMoneyTable {money} />
</DashboardPanel>
