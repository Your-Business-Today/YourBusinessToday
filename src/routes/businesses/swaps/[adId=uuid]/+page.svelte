<script lang="ts">
	import SkillSwapOfferForm from '$lib/components/skillSwaps/SkillSwapOfferForm.svelte';
	import SkillSwapOffersTable from '$lib/components/skillSwaps/SkillSwapOffersTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { businessHref } from '$lib/data/businessProfiles/businessesPages';
	import { skillSwapsLabel, skillSwapsPath } from '$lib/data/skillSwaps/skillSwapPages';
	import { skillSwapWords } from '$lib/components/skillSwaps/skillSwapWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { ad, offers, accepted, offerChoices, canAccept } = $derived(data);
</script>

<svelte:head>
	<title>{ad.offering} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[{ label: skillSwapsLabel, href: skillSwapsPath }]} title={ad.offering}>
	<p class="text-sm text-ink-subtle"><a href={businessHref(ad.organisationId)} class="underline-offset-2 hover:underline">{ad.tradingName}</a>, in {ad.area}</p>
	{#if accepted !== null}
		<p class="mt-2 text-sm font-medium text-ink">{skillSwapWords.swappedWith} {accepted.tradingName}: {accepted.offering}</p>
	{:else if ad.closedAt === null}
		<p class="mt-2 text-sm text-ink-subtle">{skillSwapWords.open}</p>
	{/if}
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if offerChoices.length > 0}
		<SkillSwapOfferForm businesses={offerChoices} />
	{/if}
	<DashboardPanel title={skillSwapWords.offersTitle} count={offers.length}>
		<SkillSwapOffersTable {offers} {canAccept} />
	</DashboardPanel>
</div>
