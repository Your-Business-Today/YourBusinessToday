<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import OrganisationDetailsFields from './OrganisationDetailsFields.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { organisationDetailGroups } from '$lib/data/organisationDetailGroups';
	import { organisationSubmitClasses } from './organisationFormStyles';
	import type { Organisation } from '$lib/server/organisations/organisationRecord';

	let { organisation, onSaved }: { organisation: Organisation; onSaved: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Details saved' });
</script>

<form method="POST" action="?/updateDetails" use:enhance={tracker.submit(onSaved)} class="flex flex-col gap-8">
	<OrganisationDetailsFields details={organisation} groups={organisationDetailGroups} namePlaceholder={organisation.name} />
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={organisationSubmitClasses}>Save</SubmitButton>
</form>
