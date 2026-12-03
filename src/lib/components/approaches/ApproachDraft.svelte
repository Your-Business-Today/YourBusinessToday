<script lang="ts">
	import ApproachParagraphs from '$lib/components/prospectResearch/ApproachParagraphs.svelte';
	import ApproachRerunForm from './ApproachRerunForm.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import { redraftPromptFor } from '$lib/data/approaches/redraftPrompt';
	import type { ProspectApproach } from '$lib/data/approaches/approach';

	let { approach }: { approach: ProspectApproach } = $props();

	let isAskingForRedraft = $state(false);

	const isWaitingForRedraft = $derived(approach.redraftAskedAt !== null);
	const redraftPrompt = $derived(redraftPromptFor(approach));
</script>

<article class="flex flex-col gap-3 border-b border-hairline px-6 py-5 last:border-b-0">
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div class="flex min-w-0 flex-col gap-1">
			<h3 class="font-display text-base font-semibold text-chalk">{approach.firmName}</h3>
			<p class="text-xs text-chalk-subtle">{approach.companyNumber} · to {approach.toEmail}</p>
		</div>
		<div class="flex flex-wrap items-center gap-2">
			<CopyTextButton text={redraftPrompt} label="Copy prompt to add context" />
			<Button look="ghost" onclick={() => (isAskingForRedraft = true)}>Ask the next run to redraft</Button>
			<form method="POST" action="?/remove">
				<input type="hidden" name="approachId" value={approach.id} />
				<Button type="submit" look="ghost" isDestructive>Take out</Button>
			</form>
		</div>
	</div>
	{#if isAskingForRedraft}
		<ApproachRerunForm approachId={approach.id} onclose={() => (isAskingForRedraft = false)} />
	{/if}
	{#if isWaitingForRedraft}
		<p class="text-xs text-chalk/60">Waiting for a redraft{approach.redraftNote === null ? '' : `: ${approach.redraftNote}`}</p>
	{/if}
	<p class="font-display text-sm font-medium text-chalk">{approach.subject}</p>
	<ApproachParagraphs body={approach.body} paragraphFindings={approach.paragraphFindings} />
</article>
