<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { firmPromptOf } from '$lib/data/pipeline/firmPrompt';
	import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();

	const sendTracker = new FormTracker();
	const skipTracker = new FormTracker();
	const isReady = $derived(card.stage === pipelineStages.readyToSend);
	const canSkip = $derived(card.stage === pipelineStages.researching || isReady);
	const prompt = $derived(firmPromptOf(card));
</script>

<div class="flex flex-wrap items-center gap-3">
	{#if isReady}
		<form method="POST" action="?/send" use:enhance={sendTracker.submit()}>
			<input type="hidden" name="companyNumber" value={card.companyNumber} />
			<Button type="submit" look="primary" isSaving={sendTracker.isSaving} savingLabel="Sending…">Send</Button>
		</form>
	{/if}
	<CopyTextButton text={prompt} label="Copy prompt" />
	{#if canSkip}
		<form method="POST" action="?/skip" use:enhance={skipTracker.submit()}>
			<input type="hidden" name="companyNumber" value={card.companyNumber} />
			<Button type="submit" look="ghost" isSaving={skipTracker.isSaving} savingLabel="Skipping…">Skip</Button>
		</form>
	{/if}
</div>
