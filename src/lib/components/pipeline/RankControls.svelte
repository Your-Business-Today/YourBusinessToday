<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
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

<div class="flex flex-wrap items-center gap-3 px-6 pt-4">
	<span class="font-display text-sm font-semibold text-chalk">Place {place} of {outOf}</span>
	<form method="POST" action="?/rank" use:enhance={tracker.submit(stayOnFirm)} class="flex flex-wrap items-center gap-2">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<Button type="submit" look="ghost" name="place" value={String(lowestPlace)} disabled={isFirst}>To the top</Button>
		<Button type="submit" look="ghost" name="place" value={String(place - 1)} disabled={isFirst}>Up</Button>
		<Button type="submit" look="ghost" name="place" value={String(place + 1)} disabled={isLast}>Down</Button>
	</form>
	<form method="POST" action="?/rank" use:enhance={tracker.submit(stayOnFirm)} class="flex items-end gap-2">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Move to place">
			<input type="number" name="place" min={lowestPlace} max={outOf} step="1" required class="w-24" />
		</FormField>
		<Button type="submit" look="ghost" isSaving={tracker.isSaving} savingLabel="Moving…">Move</Button>
	</form>
</div>
