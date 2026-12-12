<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import RegisterChoiceSelect from './RegisterChoiceSelect.svelte';
	import { addDays } from '$lib/data/calendarDays';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import type { RegisterChoice, RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';

	let { entry, people, documents, refusal = '' }: { entry: RegisterRow; people: RegisterChoice[]; documents: RegisterChoice[]; refusal?: string } = $props();

	const firstLaterDay = $derived(addDays(entry.expiresOn, 1));
</script>

<DashboardPanel title={`Expires ${dayInWords(entry.expiresOn)} now`} isPadded errorMessage={refusal}>
	<form method="POST" action="?/renew" class="grid gap-4 md:grid-cols-2">
		<input type="hidden" name="entryId" value={entry.id} />
		<FormField label="New expiry">
			<input type="date" name="expiresOn" min={firstLaterDay} required />
		</FormField>
		<RegisterChoiceSelect label="Owner" name="owner" choices={people} value={entry.ownerAccountId ?? ''} isRequired />
		<RegisterChoiceSelect label="New document" name="documentId" choices={documents} value="" />
		<div class="flex items-end">
			<Button type="submit" look="primary">Renew</Button>
		</div>
	</form>
</DashboardPanel>
