<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import ConnectSection from './ConnectSection.svelte';
	import { connectSectionHeadings, onePromptExplanation } from '$lib/data/connectYourClaude';
	import { onePrompt } from '$lib/onboarding/onboarding';
</script>

<ConnectSection stepNumber={3} heading={connectSectionHeadings.prompt}>
	<p class="text-sm text-ink-muted">{onePromptExplanation}</p>
	<p class="min-w-0 font-mono text-sm wrap-anywhere whitespace-pre-wrap text-ink">{onePrompt}</p>
	<div><CopyTextButton text={onePrompt} label="Copy the prompt" /></div>
</ConnectSection>
