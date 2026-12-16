<script lang="ts">
	import ArchiveNotArrived from '../jbbStock/ArchiveNotArrived.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PartiesTable from './PartiesTable.svelte';
	import PartyContactBook from './PartyContactBook.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ArchivedParty } from '$lib/legacyArchives/jbb/directory/archivedParty';
	import type { PartyPageWords } from '$lib/legacyArchives/jbb/directory/partyPageWords';

	let { parties, words }: { parties: ArchivedParty[] | null; words: PartyPageWords } = $props();
</script>

<svelte:head>
	<title>{words.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">{words.title}</PageTitle>
	{#if parties !== null}
		<p class="text-sm text-ink-subtle">{words.summaryOf(parties.length)}</p>
		<DashboardPanel>
			<PartiesTable {parties} nameLabel={words.nameLabel} contactLabel={words.contactLabel} />
		</DashboardPanel>
		<DashboardPanel>
			<div class="divide-y divide-line">
				{#each parties as party (party.partyId)}<PartyContactBook {party} />{/each}
			</div>
		</DashboardPanel>
	{:else}
		<ArchiveNotArrived message={words.awaitingMessage} />
	{/if}
</div>
