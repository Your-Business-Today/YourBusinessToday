<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { registerServices, type ServiceKey } from '$lib/data/books/serviceCosts/registerServices';
	import type { PayingCompany } from '$lib/data/books/serviceCosts/payingCompany';

	type ChoiceProps = { companies: PayingCompany[]; companyLabel: string; chosenService?: ServiceKey | null };
	let { companies, companyLabel, chosenService = null }: ChoiceProps = $props();
</script>

<FormField label="Service">
	<select name="service" required>
		{#each registerServices as service (service.key)}
			<option value={service.key} selected={service.key === chosenService}>{service.title}</option>
		{/each}
	</select>
</FormField>
<FormField label={companyLabel}>
	<select name="payerOrganisationId" required>
		{#each companies as company (company.id)}
			<option value={company.id}>{company.name}</option>
		{/each}
	</select>
</FormField>
