<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmergencyContactList from '$lib/components/legacyArchive/jbbCompliance/EmergencyContactList.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, contacts } = $derived(data);
</script>

<svelte:head>
	<title>Emergency contacts — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Emergency contacts</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Each person's latest emergency contact, for whoever is on site when something happens.</p>
		<DashboardPanel>
			<EmergencyContactList {contacts} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, each person's emergency contact is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
