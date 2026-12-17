<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { skillSwapHref } from '$lib/data/skillSwaps/skillSwapPages';
	import type { SkillSwapAd } from '$lib/data/skillSwaps/skillSwap';
	import { skillSwapWords } from './skillSwapWords';

	let { ads }: { ads: SkillSwapAd[] } = $props();

	const columns = [
		{ key: 'offering', label: 'Will do' },
		{ key: 'business', label: 'Business' },
		{ key: 'area', label: 'Where' },
		{ key: 'postedAt', label: 'Posted', isWideOnly: true }
	];
</script>

<RecordsTable label={skillSwapWords.adsTitle} {columns} rows={ads} keyOf={(ad) => ad.id} hrefOf={(ad) => skillSwapHref(ad.id)} emptyMessage={skillSwapWords.noOpenAds} isCardsOnPhone>
	{#snippet cells(ad)}
		<RecordsCell label="Will do"><a href={skillSwapHref(ad.id)} class="font-medium text-ink underline-offset-2 hover:underline">{ad.offering}</a></RecordsCell>
		<RecordsCell label="Business">{ad.tradingName}</RecordsCell>
		<RecordsCell label="Where">{ad.area}</RecordsCell>
		<RecordsCell label="Posted" isWideOnly>{formatBritishDate(ad.postedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
