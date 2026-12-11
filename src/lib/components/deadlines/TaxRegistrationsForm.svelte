<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { payePaymentChoices, payePaymentLabels, vatPeriodChoices, vatPeriodLabels, type TaxRegistrations } from '$lib/data/companyDeadlines/taxRegistrations';
	import { registrationsPanelTitle } from './companyDeadlinesWords';

	let { registrations, refusal = '' }: { registrations: TaxRegistrations; refusal?: string } = $props();
</script>

<DashboardPanel title={registrationsPanelTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/saveRegistrations" class="flex flex-col gap-4 md:flex-row md:items-end">
		<FormField label="VAT" class="md:flex-1">
			<select name="vatPeriods" value={registrations.vatPeriods} required>
				{#each vatPeriodChoices as choice (choice)}
					<option value={choice}>{vatPeriodLabels[choice]}</option>
				{/each}
			</select>
		</FormField>
		<FormField label="PAYE" class="md:flex-1">
			<select name="payePayments" value={registrations.payePayments} required>
				{#each payePaymentChoices as choice (choice)}
					<option value={choice}>{payePaymentLabels[choice]}</option>
				{/each}
			</select>
		</FormField>
		<label class="flex h-10 items-center gap-2 text-sm text-ink">
			<input type="checkbox" name="isCisContractor" checked={registrations.isCisContractor} />
			CIS contractor
		</label>
		<Button type="submit" look="primary">Save</Button>
	</form>
</DashboardPanel>
