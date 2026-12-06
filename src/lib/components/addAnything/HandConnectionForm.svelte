<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { connectionHowLabels, connectionHows, networkConnectionLimits } from '$lib/data/networkConnectionRules';

	let { personId }: { personId: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/addPersonConnection" use:enhance={tracker.submit()} class="flex flex-wrap items-end gap-3">
	<input type="hidden" name="personId" value={personId} />
	<FormField label="Who they know">
		<input name="otherName" required maxlength={networkConnectionLimits.longestPersonName} placeholder="Their full name" />
	</FormField>
	<FormField label="How">
		<select name="how" required>
			{#each connectionHows as how (how)}
				<option value={how}>{connectionHowLabels[how]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Since" hint="YYYY or YYYY-MM">
		<input name="since" pattern={'[0-9]{4}(-(0[1-9]|1[0-2]))?'} placeholder="2019" />
	</FormField>
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Add connection</Button>
</form>
