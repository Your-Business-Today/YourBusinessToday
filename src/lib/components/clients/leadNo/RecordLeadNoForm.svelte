<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { howToldLength, leadNoDays, leadRefusalFields } from '$lib/data/leadNo/leadNoRules';

	let { today }: { today: string } = $props();
</script>

<form method="POST" action="?/recordLeadNo" class="flex flex-col gap-4">
	<FormField label="They told us No on">
		<input type="date" name={leadRefusalFields.toldOn} max={today} value={today} required />
	</FormField>
	<FormField label="How they told us" hint={`Such as: phoned Jeremy, or replied to Nigel's email. Deletion is then due within ${leadNoDays.toDeleteAfterNo} days.`}>
		<input type="text" name={leadRefusalFields.howTold} minlength={howToldLength.minimum} maxlength={howToldLength.maximum} required />
	</FormField>
	<div>
		<SubmitButton savingLabel="Recording…">Record their No</SubmitButton>
	</div>
</form>
