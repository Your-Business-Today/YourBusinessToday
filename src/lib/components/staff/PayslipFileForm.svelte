<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { invalidateAll } from '$app/navigation';
	import { addPayslipFile } from './addPayslipFile';
	import { payslipFileTypes } from '$lib/data/staff/payslips/payslipRules';

	const accepted = payslipFileTypes.join(',');

	let formRound = $state(0);
	let isSaving = $state(false);
	let errorMessage = $state<string | null>(null);

	async function keepFile(event: SubmitEvent) {
		event.preventDefault();
		isSaving = true;
		try {
			errorMessage = await addPayslipFile(event.currentTarget as HTMLFormElement);
			if (errorMessage === null) formRound += 1;
			await invalidateAll();
		} finally {
			isSaving = false;
		}
	}
</script>

{#key formRound}
	<form onsubmit={keepFile} class="flex flex-col gap-4 md:flex-row md:items-end">
		<FormField label="Payslip PDF from the payroll software">
			<input type="file" name="file" accept={accepted} required />
		</FormField>
		<Button type="submit" look="primary" disabled={isSaving}>Keep the payslip</Button>
	</form>
	<FormErrorNote message={errorMessage} />
{/key}
