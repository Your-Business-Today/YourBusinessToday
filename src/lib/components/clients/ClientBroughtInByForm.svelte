<script lang="ts">
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FieldSaveState from '$lib/components/site/FieldSaveState.svelte';
	import BroughtInBySelect from './BroughtInBySelect.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

	let { ownerId, staffMembers }: { ownerId: string | null; staffMembers: StaffMember[] } = $props();

	function submitChosenPerson(event: Event & { currentTarget: HTMLSelectElement }): void {
		const select = event.currentTarget;
		select.form?.requestSubmit();
	}

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/setBroughtInBy" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex max-w-xs flex-col gap-2">
	<FormField label="Brought in by">
		<BroughtInBySelect chosenId={ownerId} {staffMembers} onchange={submitChosenPerson} />
	</FormField>
	<FieldSaveState {tracker} />
</form>
