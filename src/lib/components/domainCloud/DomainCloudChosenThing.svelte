<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { areaKindInks, domainCloudMessages } from './domainCloudLook';
	import type { DomainCloudWord } from '$lib/data/domainCloud/domainCloud';

	let { word, onshowwhole }: { word: DomainCloudWord; onshowwhole: () => void } = $props();
</script>

<section aria-label="The thing chosen" class="flex flex-wrap items-start gap-4">
	<div class="flex min-w-0 flex-[999_1_20rem] flex-col gap-1">
		<p class={`text-xs uppercase tracking-wide ${areaKindInks[word.areaKind]}`}>{word.areaTitle}</p>
		<h3 class="font-display text-2xl font-bold text-ink wrap-anywhere">{word.title}</h3>
		<p class="text-ink-muted">{word.summary}</p>
		<p class="text-sm text-ink-muted">{domainCloudMessages.chosenFacts(word)}</p>
	</div>
	<Button onclick={onshowwhole}>Show the whole business</Button>
</section>
