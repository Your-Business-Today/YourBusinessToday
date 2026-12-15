<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RegisterItemsTable from '$lib/components/legacyArchive/jbbRegisters/RegisterItemsTable.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { kind, tabs, items } = $derived(data);
</script>

<svelte:head>
	<title>Registers — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Registers</PageTitle>
	{#if items !== null}
		<p class="text-sm text-ink-subtle">Insurances, subscriptions, vans and trade accounts, with the dates that matter. Anything lapsed or due inside 30 days of the export is flagged.</p>
		<DashboardPanel>
			<div class="px-6 pt-2"><TabStrip {tabs} selectedKey={kind.key} /></div>
			<RegisterItemsTable {items} {kind} />
		</DashboardPanel>
	{:else}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the company registers are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
