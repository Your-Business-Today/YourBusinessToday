<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { organisationSubmitClasses } from './organisationFormStyles';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';

	let { organisationName, onInvited }: { organisationName: string; onInvited: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Invitation sent' });
</script>

<form method="POST" action="?/invitePerson" use:enhance={tracker.submit(onInvited)} class="flex flex-col gap-4">
	<SmallCapsField label="Email address">
		<input name="email" type="email" required placeholder="Where to send the invitation" class={fieldClasses} />
	</SmallCapsField>
	<label class="flex items-center gap-3 text-sm">
		<input type="checkbox" name="isManager" class="accent-action" />
		Project manager — they can bring people on to {organisationName} and anything under it
	</label>
	<p class="text-xs text-ink-subtle">
		They are on every project under {organisationName} straight away, and on each new one as it starts.
		Someone new here sets a password from the email; someone with an account just signs in.
	</p>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Inviting…" class={organisationSubmitClasses}>
		Invite
	</SubmitButton>
</form>
