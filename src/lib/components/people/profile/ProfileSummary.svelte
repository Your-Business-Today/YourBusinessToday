<script lang="ts">
	import CaptureSourceLink from './CaptureSourceLink.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import type { ProfileFacts } from '$lib/server/network/profileFactRecords';

	let { facts, captureNames }: { facts: ProfileFacts; captureNames: Map<string, string> } = $props();

	const { headline, location, about } = $derived(facts.fields);
</script>

<section class="flex flex-col gap-2">
	<h2 class="font-display text-xl">Profile</h2>
	{#if headline !== null}<p class="text-chalk">{headline}</p>{/if}
	{#if location !== null}<p class="text-sm text-chalk/60">{location}</p>{/if}
	{#if about !== null}<ProseText text={about} />{/if}
	{#if facts.profileCaptureId !== null}
		<CaptureSourceLink captureId={facts.profileCaptureId} {captureNames} />
	{/if}
</section>
