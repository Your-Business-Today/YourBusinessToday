<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import CompanyChoiceRow from './CompanyChoiceRow.svelte';
	import { firstTermsLimits } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';
	import { returnPathField } from '$lib/data/returnPathField';
	import { openingFields } from '$lib/data/selfDeclaredBusiness/openingRules';
	import type { CompanyChoice } from '$lib/data/selfDeclaredBusiness/openingRules';

	let { companies, given, returnPath }: { companies: CompanyChoice[]; given: Record<string, string>; returnPath: string } = $props();
</script>

<form method="POST" action="?/open" class="flex flex-col gap-4 border-t border-line pt-6">
	<fieldset class="flex flex-col gap-2">
		<legend class="mb-2 text-ink">Choose your company</legend>
		{#each companies as company (company.companyNumber)}
			<CompanyChoiceRow {company} isChosen={given[openingFields.companyNumber] === company.companyNumber} />
		{/each}
	</fieldset>
	<p class="text-ink-muted">To accept these terms for your business, give your own name and your role in it.</p>
	<FormField label="Your name">
		<input name={openingFields.name} value={given[openingFields.name] ?? ''} maxlength={firstTermsLimits.longestName} autocomplete="name" required />
	</FormField>
	<FormField label="Your role">
		<input name={openingFields.role} value={given[openingFields.role] ?? ''} maxlength={firstTermsLimits.longestRole} autocomplete="organization-title" required />
	</FormField>
	<input type="hidden" name={returnPathField} value={returnPath} />
	<Button type="submit" look="primary" size="large">I accept these terms and open my business</Button>
</form>
