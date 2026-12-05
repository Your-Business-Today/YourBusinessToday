<script lang="ts">
	import AddAnythingBox from '$lib/components/addAnything/AddAnythingBox.svelte';
	import { describeRegarding } from '$lib/data/prospectLinks/linkedFirm';
	import { firmContextActions } from '$lib/data/prospectContext/firmContextActions';
	import { findingNumberOf } from '$lib/data/pipeline/findingNumbers';
	import { paragraphsWithFindings } from '$lib/data/approaches/paragraphFindings';
	import type { ProspectApproach } from '$lib/data/approaches/approach';

	let { approach, companyNumber, regarding }: { approach: ProspectApproach | null; companyNumber: string; regarding: string[] } = $props();

	const paragraphs = $derived(approach === null ? [] : paragraphsWithFindings(approach.body, approach.paragraphFindings));
	const lines = $derived(paragraphs.map(({ paragraph, finding }) => ({ paragraph, number: findingNumberOf(finding) })));
</script>

<div class="flex min-w-0 flex-col gap-4 p-6">
	{#if approach === null}
		<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">The email</h3>
		<p class="text-sm text-chalk/50">Not written yet. It is written from the findings once all five are kept.</p>
		<AddAnythingBox actions={firmContextActions(companyNumber)} />
	{:else}
		<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">The email, to {approach.toEmail}{describeRegarding(regarding)}</h3>
		<p class="font-display text-sm font-semibold text-chalk">{approach.subject}</p>
		{#each lines as { paragraph, number }, index (index)}
			<p class="text-sm whitespace-pre-line text-chalk/80">
				{paragraph}{#if number !== null}<sup class="ml-0.5 font-display text-xs font-semibold text-go">{number}</sup>{/if}
			</p>
		{/each}
	{/if}
</div>
