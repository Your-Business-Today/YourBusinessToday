<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WeeklyCashflowAccuracyTable from './WeeklyCashflowAccuracyTable.svelte';
	import { weeksOutChoices } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAccuracy';
	import type { WeeklyCashflowAsAt } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAsAt';

	let { asAt }: { asAt: WeeklyCashflowAsAt } = $props();

	const { asAtDay, weeksOut, accuracy, accuracySummary } = $derived(asAt);
	const tabs = $derived(
		weeksOutChoices.map((choice) => ({ key: String(choice), label: `${choice} weeks out`, count: null, href: `?asAt=${asAtDay}&weeksOut=${choice}` }))
	);
</script>

<DashboardPanel title="Forecast against the bank">
	<TabStrip {tabs} selectedKey={String(weeksOut)} />
	<p class="text-sm text-ink-subtle">{accuracySummary}</p>
	<WeeklyCashflowAccuracyTable weeks={accuracy} />
</DashboardPanel>
