<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmergencyContactCard from '$lib/components/legacyArchive/jbbCompliance/EmergencyContactCard.svelte';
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
			{#if contacts.length === 0}
				<EmptyState title="No emergency contacts yet" message="They arrive with each new starter's Emergency Contact Form." />
			{/if}
			{#if contacts.length > 0}
				<ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{#each contacts as contact (contact.key)}
						<EmergencyContactCard {contact} />
					{/each}
				</ul>
			{/if}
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
