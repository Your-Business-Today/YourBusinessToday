<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { panelClasses, primaryButtonClasses } from '$lib/components/site/formStyles';

	let { emailAddress }: { emailAddress: string } = $props();
</script>

<form method="POST" action="?/beginAuthenticator" class={panelClasses}>
	<p class="font-display text-lg">Authenticator app</p>
	<p class="text-sm text-ink-muted">
		A code from an app on your phone or computer, such as Google Authenticator, Microsoft Authenticator or 1Password.
	</p>
	<SubmitButton class="{primaryButtonClasses} self-start" savingLabel="Starting…">Use an authenticator app</SubmitButton>
</form>
<form method="POST" action="?/emailCode" class={panelClasses}>
	<p class="font-display text-lg">Code by email</p>
	<p class="text-sm text-ink-muted">A code sent to {emailAddress} each time you sign in.</p>
	<SubmitButton class="{primaryButtonClasses} self-start" savingLabel="Sending…">Email me codes</SubmitButton>
</form>
