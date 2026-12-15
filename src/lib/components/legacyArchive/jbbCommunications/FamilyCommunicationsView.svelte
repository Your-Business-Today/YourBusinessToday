<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FiledEmailsTable from './FiledEmailsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import type { FamilyCommunicationsPage } from '$lib/server/legacyArchives/jbb/communications/communicationsPages';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: FamilyCommunicationsPage } = $props();

	const { family, chips, picked, emails } = $derived(page);
	const emptyMessage = $derived(picked === null ? `No ${family.label.toLowerCase()}s were filed.` : `Nothing was filed as ${picked.chipLabel}.`);
</script>

<svelte:head>
	<title>{family.pathway} communications — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="text-sm text-ink-subtle">{family.pathway}</p>
	<PageTitle size="compact">Communications</PageTitle>
	{#if emails !== null}
		<p class="text-sm text-ink-subtle">The emails themselves stayed in the mailbox; this is the portal's record of each one filed here.</p>
		<DashboardPanel>
			<div class="px-6 pt-2"><TabStrip tabs={chips.tabs} selectedKey={chips.selectedKey} /></div>
			<FiledEmailsTable {emails} {emptyMessage} />
		</DashboardPanel>
	{:else}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every email filed here is listed.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
