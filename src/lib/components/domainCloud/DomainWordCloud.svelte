<script lang="ts">
	import DomainCloudChosenThing from './DomainCloudChosenThing.svelte';
	import DomainCloudKey from './DomainCloudKey.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { areaKindInks, domainCloudMessages } from './domainCloudLook';
	import { cloudShown } from '$lib/data/domainCloud/cloudShown';
	import type { DomainCloud } from '$lib/data/domainCloud/domainCloud';

	let { cloud, businessName }: { cloud: DomainCloud; businessName: string } = $props();

	let chosenSlug = $state<string | null>(null);
	const shownWords = $derived(cloudShown(cloud, chosenSlug));
	const chosenWord = $derived(shownWords.find((word) => word.isChosen));
	const { words, areaCount } = $derived(cloud);
	const wordCount = $derived(words.length);
	const countLine = $derived(
		chosenWord === undefined
			? domainCloudMessages.wholeCount(wordCount, areaCount)
			: domainCloudMessages.partCount(shownWords.length, wordCount)
	);
</script>

{#if wordCount === 0}
	<EmptyState message={domainCloudMessages.nothingKept(businessName)} />
{:else}
	<div class="flex min-w-0 flex-col gap-4">
		<p class="max-w-prose text-ink-muted">{domainCloudMessages.introduction(businessName)}</p>
		<DomainCloudKey />
		{#if chosenWord !== undefined}
			<DomainCloudChosenThing word={chosenWord} onshowwhole={() => (chosenSlug = null)} />
		{/if}
		<div class="flex min-h-64 flex-wrap items-center justify-center gap-x-4 gap-y-1 py-6">
			{#each shownWords as word (word.slug)}
				<button
					type="button"
					title={word.summary}
					aria-pressed={word.isChosen}
					onclick={() => (chosenSlug = word.slug)}
					class={`min-h-11 max-w-full px-0.5 font-display leading-tight wrap-anywhere hover:underline ${areaKindInks[word.areaKind]}`}
					style={`font-size: ${word.size}rem`}>{word.title}</button
				>
			{/each}
		</div>
		<p class="text-sm text-ink-subtle">{countLine}</p>
	</div>
{/if}
