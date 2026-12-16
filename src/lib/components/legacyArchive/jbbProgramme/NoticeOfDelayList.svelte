<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ClaimCard from './ClaimCard.svelte';
	import ClaimList from './ClaimList.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { notices }: { notices: ArchivedRequest[] } = $props();
</script>

<ClaimList isEmpty={notices.length === 0} emptyText="No Notices of Delay on this project.">
	{#each notices as nod (nod.requestId)}
		<ClaimCard reference={nod.reference} title={nod.title} description={nod.description.trim()} href={requestHrefOf(nod)}>
			{#snippet aside()}
				<Badge label={nod.statusName} tone="neutral" />
				<span class="text-xs text-ink-subtle">{keptDateOf(nod.issuedOn)}</span>
			{/snippet}
		</ClaimCard>
	{/each}
</ClaimList>
