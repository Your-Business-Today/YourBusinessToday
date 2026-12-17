<script lang="ts">
	import PostSkillSwapAdForm from '$lib/components/skillSwaps/PostSkillSwapAdForm.svelte';
	import SkillSwapAdsTable from '$lib/components/skillSwaps/SkillSwapAdsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { skillSwapsLabel } from '$lib/data/skillSwaps/skillSwapPages';
	import { skillSwapWords } from '$lib/components/skillSwaps/skillSwapWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { ads, tradingBusinesses } = $derived(data);
</script>

<svelte:head>
	<title>{skillSwapsLabel} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={skillSwapsLabel}>
	<p class="text-sm text-ink-subtle">{skillSwapWords.introduction}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title={skillSwapWords.adsTitle} count={ads.length}>
		<SkillSwapAdsTable {ads} />
	</DashboardPanel>
	<PostSkillSwapAdForm businesses={tradingBusinesses} />
</div>
