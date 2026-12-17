<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { businessHref } from '$lib/data/businessProfiles/businessesPages';
	import type { SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';
	import AcceptOfferButton from './AcceptOfferButton.svelte';
	import { skillSwapWords } from './skillSwapWords';

	let { offers, canAccept }: { offers: SkillSwapOffer[]; canAccept: boolean } = $props();

	const offerColumns = [
		{ key: 'offering', label: 'Will do in return' },
		{ key: 'business', label: 'Business' },
		{ key: 'offeredAt', label: 'Offered', isWideOnly: true }
	];
	const columns = $derived(canAccept ? [...offerColumns, { key: 'accept', label: '' }] : offerColumns);
</script>

<RecordsTable label={skillSwapWords.offersTitle} {columns} rows={offers} keyOf={(offer) => offer.id} emptyMessage={skillSwapWords.noOffers} isCardsOnPhone>
	{#snippet cells(offer)}
		<RecordsCell label="Will do in return"><span class="whitespace-pre-line">{offer.offering}</span></RecordsCell>
		<RecordsCell label="Business"><a href={businessHref(offer.organisationId)} class="text-ink underline-offset-2 hover:underline">{offer.tradingName}</a></RecordsCell>
		<RecordsCell label="Offered" isWideOnly>{formatBritishDate(offer.offeredAt)}</RecordsCell>
		{#if canAccept}
			<RecordsCell><AcceptOfferButton offerId={offer.id} /></RecordsCell>
		{/if}
	{/snippet}
</RecordsTable>
