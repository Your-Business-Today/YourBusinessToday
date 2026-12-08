<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import PackSignerFields from '$lib/components/portal/contract/PackSignerFields.svelte';
	import { packSigningFields as fields } from '$lib/data/contractPackSigningRules';

	let { documentId, versionNumber, today }: { documentId: string; versionNumber: number; today: string } = $props();

	const tracker = new FormTracker({ doneNotice: 'Signed' });
</script>

<form method="post" action="?/sign" use:enhance={tracker.submit()} class="flex flex-col gap-3">
	<FormErrorNote message={tracker.errorMessage} />
	<input type="hidden" name={fields.documentId} value={documentId} />
	<input type="hidden" name={fields.versionNumber} value={versionNumber} />
	<PackSignerFields {fields} {today} />
	<label class="flex items-start gap-2 text-sm text-ink-muted">
		<input type="checkbox" name={fields.isAuthorisedToSign} required />
		<span>I accept this document, version {versionNumber}, and I am authorised to sign it for my organisation.</span>
	</label>
	<div><Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Signing…" savedLabel="Signed">Accept and sign</Button></div>
</form>
