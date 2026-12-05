<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import ArrowIcon from '$lib/components/site/ArrowIcon.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { lowestPlace } from '$lib/data/approachRanking/rankRules';
	import { pipelineHref, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { ReadyRanking } from '$lib/data/approachRanking/readyRanking';

	let { companyNumber, ranking }: { companyNumber: string; ranking: ReadyRanking } = $props();

	const tracker = new FormTracker();
	const { place, outOf } = $derived(ranking);
	const isFirst = $derived(place <= lowestPlace);
	const isLast = $derived(place >= outOf);
	const stayOnFirm = () => goto(pipelineHref(pipelineStages.readyToSend, companyNumber), { noScroll: true, keepFocus: true });
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-2 px-6 pt-3">
	<span class="font-display text-sm font-semibold text-chalk">Place {place} of {outOf}</span>
	<form method="POST" action="?/rank" use:enhance={tracker.submit(stayOnFirm)} class="flex flex-wrap items-center gap-2">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<Button type="submit" look="secondary" name="place" value={String(lowestPlace)} disabled={isFirst || tracker.isSaving}>To the top</Button>
		<Button type="submit" look="secondary" name="place" value={String(place - 1)} disabled={isFirst || tracker.isSaving}><ArrowIcon direction="up" /> Up</Button>
		<Button type="submit" look="secondary" name="place" value={String(place + 1)} disabled={isLast || tracker.isSaving}><ArrowIcon direction="down" /> Down</Button>
		<Button type="submit" look="secondary" name="place" value={String(outOf)} disabled={isLast || tracker.isSaving}>To the bottom</Button>
	</form>
	<span class="text-xs text-chalk-subtle">Or drag its row in the list to the place it should hold.</span>
</div>
