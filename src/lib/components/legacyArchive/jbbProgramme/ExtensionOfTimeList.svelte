<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ClaimCard from './ClaimCard.svelte';
	import ClaimList from './ClaimList.svelte';
	import { type ClaimedExtension } from '$lib/legacyArchives/jbb/programme/programmeClaims';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';

	let { extensions }: { extensions: ClaimedExtension[] } = $props();
</script>

<ClaimList isEmpty={extensions.length === 0} emptyText="No Extensions of Time on this project.">
	{#each extensions as { eot, fromNoticeReference, daysText } (eot.requestId)}
		<ClaimCard reference={eot.reference} title={eot.title} description={eot.description.trim()} href={requestHrefOf(eot)}>
			{#snippet aside()}
				{#if daysText !== ''}
					<span class="text-xs text-ink-subtle">{daysText}</span>
				{/if}
				{#if fromNoticeReference !== null}
					<Badge label={`from ${fromNoticeReference}`} tone="progress" />
				{/if}
				<Badge label={eot.statusName} tone="neutral" />
				<span class="text-xs text-ink-subtle">{keptDateOf(eot.issuedOn)}</span>
			{/snippet}
		</ClaimCard>
	{/each}
</ClaimList>
