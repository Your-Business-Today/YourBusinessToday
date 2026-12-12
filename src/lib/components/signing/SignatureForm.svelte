<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';

	let { signerName, ownerName }: { signerName: string; ownerName: string } = $props();

	const tracker = new FormTracker({ doneNotice: 'Signed' });
</script>

<form method="POST" action="?/sign" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-4 rounded-md border border-line bg-surface p-6">
	<h2 class="font-display text-lg font-medium text-ink">Sign</h2>
	<FormField label="Your full name" hint="Typed here, it is your signature">
		<input type="text" name="signedName" required maxlength={limits.longestSignedName} value={signerName} autocomplete="name" />
	</FormField>
	<FormField label="Your position" hint="Such as Director">
		<input type="text" name="signedPosition" required maxlength={limits.longestSignedPosition} autocomplete="organization-title" />
	</FormField>
	<FormField label="Signing for" hint={`The company you sign for, or your own name if you sign for yourself`}>
		<input type="text" name="signingFor" required maxlength={limits.longestSigningFor} autocomplete="organization" />
	</FormField>
	<label class="flex items-start gap-2 text-sm text-ink">
		<input type="checkbox" name="agreesToSignElectronically" required class="mt-1" />
		<span>I agree to sign electronically, and that my typed name above is my signature on this document.</span>
	</label>
	<label class="flex items-start gap-2 text-sm text-ink">
		<input type="checkbox" name="isAuthorised" required class="mt-1" />
		<span>I am authorised to sign for who I named above.</span>
	</label>
	<p class="text-xs text-ink-subtle">
		When you sign, the time, your IP address, your browser and a fingerprint of the document are recorded with your signature, and
		everyone asked to sign, and {ownerName}, are emailed the signed copy once everyone has signed.
	</p>
	<FormErrorNote message={tracker.errorMessage} />
	<div><SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Signing…">Sign the document</SubmitButton></div>
</form>
