<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { bugCausePeriodLinks } from './bugCausePeriodLinks';
	import type { BugCausesOnTab } from '$lib/server/causeClasses/bugCausesOnTab';

	let { projectId, bugCauses }: { projectId: string; bugCauses: BugCausesOnTab } = $props();

	const periodLinks = $derived(bugCausePeriodLinks(projectId));
</script>

<DashboardPanel title="Bugs by cause">
	{#snippet toolbar()}
		<TabStrip tabs={periodLinks} selectedKey={bugCauses.period} />
	{/snippet}
	<div class="grid grid-cols-2 gap-3 p-6 sm:grid-cols-3 lg:grid-cols-5">
		{#each bugCauses.counts as cause (cause.name)}
			<StatTile label={cause.name} value={String(cause.count)} />
		{/each}
	</div>
</DashboardPanel>
