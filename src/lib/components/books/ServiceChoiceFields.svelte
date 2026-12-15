<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { registerServices } from '$lib/data/books/serviceCosts/registerServices';
	import type { PayingCompany } from '$lib/data/books/serviceCosts/payingCompany';

	let { companies, companyLabel }: { companies: PayingCompany[]; companyLabel: string } = $props();
</script>

<FormField label="Service">
	<select name="service" required>
		{#each registerServices as service (service.key)}
			<option value={service.key}>{service.title}</option>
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
