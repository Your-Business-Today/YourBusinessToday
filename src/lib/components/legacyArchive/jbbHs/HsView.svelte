<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import HsAuditsTable from './HsAuditsTable.svelte';
	import HsRecordsTable from './HsRecordsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import type { HsRegisterPage } from '$lib/server/legacyArchives/jbb/hs/hsPage';
	import { HsPanes } from '$lib/legacyArchives/jbb/hs/hsPanes';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register }: { register: HsRegisterPage } = $props();

	const { project, pane } = $derived(register);
	const noActions = 'No corrective actions on this project — issuing an audit puts its findings here.';
	const nothingRegistered = 'Nothing on the register for this project yet.';
</script>

<svelte:head>
	<title>H&S: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: H&S</PageTitle>
	<DashboardPanel>
		<div class="px-6 pt-2">
			<TabStrip tabs={register.tabs} selectedKey={pane} />
		</div>
		{#if pane === HsPanes.actions}
			<HsRecordsTable records={register.actions} label="Corrective actions" emptyMessage={noActions} />
		{:else if pane === HsPanes.register}
			<HsRecordsTable records={register.register} label="Register" emptyMessage={nothingRegistered} showsKind />
		{:else}
			<HsAuditsTable audits={register.audits} />
		{/if}
	</DashboardPanel>
</div>
