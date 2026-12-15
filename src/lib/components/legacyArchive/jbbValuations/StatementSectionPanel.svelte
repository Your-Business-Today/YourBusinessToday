<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StatementLinesTable from './StatementLinesTable.svelte';
	import { counted } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import { moneyOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { StatementSection } from '$lib/legacyArchives/jbb/valuations/statementSections';

	let { section }: { section: StatementSection } = $props();
</script>

<DashboardPanel title={section.name}>
	<p class="text-sm text-ink-subtle">
		{counted(section.lineCount, 'line')} · Claimed £{moneyOf(section.claimed)} · Total £{moneyOf(section.total)}
	</p>
	{#each section.groups as group (group.key)}
		<h3 class="mt-4 flex flex-wrap justify-between gap-2 font-display text-sm font-semibold">
			<span>{group.heading}</span>
			<span class="font-normal text-ink-subtle">£{moneyOf(group.amount)} · claimed £{moneyOf(group.claimed)}</span>
		</h3>
		<StatementLinesTable label={group.heading === '' ? section.name : group.heading} lines={group.lines} />
	{/each}
</DashboardPanel>
