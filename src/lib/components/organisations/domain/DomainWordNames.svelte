<script lang="ts">
	import { domainThingHref } from './domainTabs';
	import type { DomainWord } from '$lib/data/domainReading';

	let { word, thingTitles }: { word: DomainWord; thingTitles: Map<string, string> } = $props();

	const { namesThingSlug, namesStatus, isRole } = $derived(word);
</script>

{#if namesThingSlug !== null}
	<a href={domainThingHref(namesThingSlug)} class="text-ink transition hover:text-action">{thingTitles.get(namesThingSlug) ?? namesThingSlug}</a>
	{#if namesStatus !== null}
		<span class="text-ink-subtle">in {namesStatus}</span>
	{/if}
{/if}
{#if isRole}
	<span class="text-ink-subtle">A role</span>
{/if}
