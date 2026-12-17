<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ClaimCard from './ClaimCard.svelte';
	import ClaimList from './ClaimList.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { claimPeriodOf, claimRateTextOf, poundsAndPenceOf, type LadClaim } from '$lib/legacyArchives/jbb/programme/programmeLadClaims';

	let { lads }: { lads: LadClaim[] } = $props();
</script>

<ClaimList isEmpty={lads.length === 0} emptyText="No LADs claims recorded on this project.">
	{#each lads as lad (lad.ladClaimId)}
		<ClaimCard reference={lad.reference} title={lad.title} description={lad.description}>
			{#snippet aside()}
				<Badge label={lad.statusName} tone="neutral" />
				<span class="text-xs text-ink-subtle">{keptDateOf(lad.raisedAt)}</span>
			{/snippet}
			<p class="mt-1 text-xs text-ink-subtle">
				{claimPeriodOf(lad)}{claimRateTextOf(lad)} · <span class="font-medium text-ink">{poundsAndPenceOf(lad.amount)}</span>
			</p>
		</ClaimCard>
	{/each}
</ClaimList>
