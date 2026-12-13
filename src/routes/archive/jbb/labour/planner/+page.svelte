<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import LabourWeekPicker from '$lib/components/legacyArchive/jbbLabour/LabourWeekPicker.svelte';
	import WeekPlannerTable from '$lib/components/legacyArchive/jbbLabour/WeekPlannerTable.svelte';
	import WeekPlannerTotals from '$lib/components/legacyArchive/jbbLabour/WeekPlannerTotals.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { plan } = $derived(data);
</script>

<svelte:head>
	<title>Week planner — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Week planner</PageTitle>
	{#if plan !== null}
		<p class="text-sm text-ink-subtle">Every active operative Monday to Friday, in unless an absence was recorded.</p>
		<LabourWeekPicker week={plan.week} />
		<WeekPlannerTotals {plan} />
		<DashboardPanel title="Who is in"><WeekPlannerTable workers={plan.workers} weekdays={plan.weekdays} /></DashboardPanel>
	{/if}
	{#if plan === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, each week's plan of who was in is shown here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
