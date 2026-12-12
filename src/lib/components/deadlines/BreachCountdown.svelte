<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { reportDueAt } from '$lib/data/dataBreaches/reportingDeadline';
	import { breachStandingTone, breachStandingWords } from './breachLogWords';
	import type { BreachRecord } from '$lib/data/dataBreaches/dataBreach';

	let { record }: { record: BreachRecord } = $props();

	const aMinute = 60 * 1000;
	let now = $state(new Date());

	$effect(() => {
		const ticking = setInterval(() => (now = new Date()), aMinute);
		return () => clearInterval(ticking);
	});
</script>

<DashboardPanel title="Telling the ICO" isPadded>
	<div class="flex flex-col gap-2">
		<Badge label={breachStandingWords(record, now)} tone={breachStandingTone(record, now)} />
		<p class="text-sm text-ink-subtle">Found {formatUkDayAndTime(record.foundAt)}; the 72 hours run out {formatUkDayAndTime(reportDueAt(record.foundAt))}.</p>
	</div>
</DashboardPanel>
