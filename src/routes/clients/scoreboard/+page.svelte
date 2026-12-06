<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SalesLeaderboardTable from '$lib/components/salesRegisters/SalesLeaderboardTable.svelte';
	import SalesScoreboardTable from '$lib/components/sales/SalesScoreboardTable.svelte';
	import { scoreboardRowsOf } from '$lib/data/salesScoreboard/scoreboardRows';
	import { weekInWords } from '$lib/data/salesScoreboard/scoreboardWeekWords';

	let { data } = $props();

	const { scoreboard, standings } = $derived(data);
	const rows = $derived(scoreboardRowsOf(scoreboard));
	const week = $derived(weekInWords(scoreboard.week));
</script>

<svelte:head>
	<title>Scoreboard — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<PageTitle>Scoreboard</PageTitle>
		<p class="text-ink-muted">
			Last week, {week}, down the sales journey, read from the site's own records. The same table is emailed to every director at seven
			each Monday morning. A stalled step moved nothing while firms waited at it: its owner is beside it.
		</p>
	</div>
	<SalesScoreboardTable {rows} />
	<DashboardPanel title="Who brought in what" count={standings.length}>
		<SalesLeaderboardTable {standings} />
	</DashboardPanel>
</div>
