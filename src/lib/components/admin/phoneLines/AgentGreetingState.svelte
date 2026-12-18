<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { primaryButtonClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
	import { hasGreetingToPush } from '$lib/data/phoneLines/agentPushRules';

	let { line }: { line: PhoneLine } = $props();

	const ringing = $derived(line.ringing);
	const isAgentHeld = $derived(ringing.voiceAgentAssistantId !== null);
	const known = $derived(line.greetingKnownOnAgent);
	const canPush = $derived(isAgentHeld && hasGreetingToPush(line));
</script>

{#if isAgentHeld}
	<div class="flex flex-col gap-2">
		<h3 class="font-display text-sm font-semibold text-ink-subtle">Ellie's greeting on Vapi</h3>
		{#if known === null}
			<p class="text-sm text-ink">YBT has not read Ellie's greeting for this line yet.</p>
		{:else if canPush}
			<p class="text-sm text-ink">Ellie was last known to say: {known}</p>
		{:else}
			<p class="text-sm text-ink">Ellie says the greeting above.</p>
		{/if}
		<div class="flex flex-wrap gap-3">
			{#if canPush}
				<form method="POST" action="?/askAgentPush">
					<input type="hidden" name={phoneLineFields.lineCode} value={line.lineCode} />
					<SubmitButton class={primaryButtonClasses} savingLabel="Asking…">Ask to push the greeting to Ellie</SubmitButton>
				</form>
			{/if}
			<form method="POST" action="?/readAgentGreeting">
				<input type="hidden" name={phoneLineFields.lineCode} value={line.lineCode} />
				<SubmitButton class={quietButtonClasses} savingLabel="Reading…">Read Ellie's live greeting</SubmitButton>
			</form>
		</div>
	</div>
{/if}
