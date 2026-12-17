<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { organisationMailboxLimits } from '$lib/data/organisationMailboxRules';

	const tracker = new FormTracker();
</script>

<DashboardPanel title="Name a mailbox" isPadded>
	<form method="POST" action="?/nameMailbox" use:enhance={tracker.submit()} class="flex flex-col gap-4">
		<FormField label="Mailbox" hint="One address, such as office@example.com. A mailbox is triaged for one organisation.">
			<input
				type="email"
				name="mailbox"
				required
				minlength={organisationMailboxLimits.shortestAddress}
				maxlength={organisationMailboxLimits.longestAddress}
			/>
		</FormField>
		<div class="flex flex-col items-start gap-1">
			<Button type="submit" isSaving={tracker.isSaving}>Name mailbox</Button>
			<FormErrorNote message={tracker.errorMessage} />
		</div>
	</form>
</DashboardPanel>
