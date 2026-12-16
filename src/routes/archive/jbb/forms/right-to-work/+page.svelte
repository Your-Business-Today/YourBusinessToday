<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RightToWorkTable from '$lib/components/legacyArchive/jbbForms/RightToWorkTable.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, asAtDay, checks, evidenceFileNames, needsALook, tabs, selectedKey } = $derived(data);
</script>

<svelte:head>
	<title>Right to work — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Right to work</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Every individual we engage, before their first day — employees and individual subcontractors, British citizens included.</p>
		<p class="text-sm text-ink-subtle">
			Done properly there is no penalty at all; done badly it is up to £60,000 per worker. A limited company subcontractor supplying their own staff is
			their responsibility, not ours. The check is the original passport seen with them present, or their share code run online, or an IDSP report.
		</p>
		{#if needsALook !== ''}<p class="text-sm font-semibold text-caution">{needsALook}</p>{/if}
		<p class="text-xs text-ink-subtle">Share codes, document references and the evidence itself stay in the export's files; they are not shown here.</p>
		<TabStrip {tabs} {selectedKey} />
		<DashboardPanel>
			<RightToWorkTable {checks} {asAtDay} {evidenceFileNames} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the right to work checks the portal kept are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
