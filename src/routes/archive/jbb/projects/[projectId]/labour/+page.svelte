<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import LabourWeekPicker from '$lib/components/legacyArchive/jbbLabour/LabourWeekPicker.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SiteRegisterTable from '$lib/components/legacyArchive/jbbLabour/SiteRegisterTable.svelte';
	import SiteWorkersTable from '$lib/components/legacyArchive/jbbLabour/SiteWorkersTable.svelte';
	import TimesheetsTable from '$lib/components/legacyArchive/jbbLabour/TimesheetsTable.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, week, timesheets, siteWorkers, register } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} labour — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: labour</PageTitle>
	{#if week !== null}<LabourWeekPicker {week} />{/if}
	<DashboardPanel title="Timesheets">
		<TimesheetsTable {timesheets} />
	</DashboardPanel>
	<DashboardPanel title="Workers on this site">
		<SiteWorkersTable {siteWorkers} />
	</DashboardPanel>
	<DashboardPanel title="Site register">
		<SiteRegisterTable {register} />
	</DashboardPanel>
</div>
