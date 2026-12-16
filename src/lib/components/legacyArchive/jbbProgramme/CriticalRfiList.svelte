<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ClaimCard from './ClaimCard.svelte';
	import ClaimList from './ClaimList.svelte';
	import RequestStatusPill from '../jbbRequests/RequestStatusPill.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { rfis }: { rfis: ArchivedRequest[] } = $props();

	const outstandingClassesOf = (rfi: ArchivedRequest): string => (rfi.isOverdue ? 'font-semibold text-negative' : 'text-ink-subtle');
</script>

<ClaimList isEmpty={rfis.length === 0} emptyText="No critical path RFIs on this project.">
	{#each rfis as rfi (rfi.requestId)}
		<ClaimCard reference={rfi.reference} title={rfi.title} description={rfi.description.trim()} href={requestHrefOf(rfi)}>
			{#snippet aside()}
				<Badge label="Critical path" tone="negative" />
				{#if rfi.daysOutstanding !== null}
					<span class={['text-xs', outstandingClassesOf(rfi)]} title="Days outstanding since raised">{rfi.daysOutstanding} d outstanding</span>
				{/if}
				<RequestStatusPill request={rfi} />
				<span class="text-xs text-ink-subtle">{keptDateOf(rfi.issuedOn)}</span>
			{/snippet}
			{#if rfi.responseDue !== ''}
				<p class="mt-1 text-xs text-ink-subtle">Response due {keptDateOf(rfi.responseDue)}</p>
			{/if}
		</ClaimCard>
	{/each}
</ClaimList>
