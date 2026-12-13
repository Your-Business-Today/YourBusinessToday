<script lang="ts">
	import SecondStepCodeField from './SecondStepCodeField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { primaryButtonClasses } from '$lib/components/site/formStyles';

	type AuthenticatorSetUp = { factorId: string; qrCode: string; secret: string };

	let { setUp, next }: { setUp: AuthenticatorSetUp; next: string } = $props();

	const svgPicture = 'data:image/svg+xml';
	const isPicture = $derived(setUp.qrCode.startsWith(svgPicture));
</script>

<form method="POST" action="?/confirmAuthenticator" class="flex flex-col gap-4">
	<p class="text-ink-muted">Scan this with your authenticator app, then type the code it shows.</p>
	{#if isPicture}
		<img src={setUp.qrCode} alt="The code to scan into your authenticator app" class="h-48 w-48 self-center bg-surface" />
	{/if}
	<p class="text-sm text-ink-subtle">
		Cannot scan it? Type this key into the app instead:
		<span class="font-mono break-all text-ink">{setUp.secret}</span>
	</p>
	<input type="hidden" name="factorId" value={setUp.factorId} />
	<input type="hidden" name="qrCode" value={setUp.qrCode} />
	<input type="hidden" name="secret" value={setUp.secret} />
	<input type="hidden" name="next" value={next} />
	<SecondStepCodeField />
	<SubmitButton class={primaryButtonClasses} savingLabel="Checking…">Turn on two-step sign-in</SubmitButton>
</form>
