<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { bankFeedLimits, starlingReadScopes } from '$lib/data/books/bankFeeds/bankFeedRules';

	let { isConnected }: { isConnected: boolean } = $props();

	const tracker = new FormTracker();
	const scopes = starlingReadScopes.join(', ');
	const tokenHint = `Make it on Starling's developer site with only ${scopes} ticked. It is kept encrypted and never shown again, to you or to us.`;
	const saveLabel = $derived(isConnected ? 'Replace the token' : 'Connect Starling');
</script>

<form method="POST" action="?/connectStarling" use:enhance={tracker.submit()} class="flex flex-col gap-4" autocomplete="off">
	<FormField label="Starling personal access token" hint={tokenHint}>
		<input
			type="password"
			name="token"
			required
			minlength={bankFeedLimits.shortestToken}
			maxlength={bankFeedLimits.longestToken}
			autocomplete="off"
			spellcheck="false"
			placeholder="Paste the token here"
		/>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Checking with Starling…">{saveLabel}</Button>
	</div>
</form>
