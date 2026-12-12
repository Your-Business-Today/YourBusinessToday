<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { LoanAccountLimits, LoanRelationships, type LoanRelationship } from '$lib/data/books/loans/loanAccountRules';
	import { relationshipLabels } from '$lib/data/books/page/loanRows';

	let { personName = '', relationship = LoanRelationships.director }: { personName?: string; relationship?: LoanRelationship } = $props();

	const relationships = Object.values(LoanRelationships);
</script>

<FormField label="Person" hint="Their full name, as they give it.">
	<input type="text" name="personName" required maxlength={LoanAccountLimits.personNameLongest} value={personName} />
</FormField>
<FormField label="How they stand to the company">
	<select name="relationship" required>
		{#each relationships as choice (choice)}
			<option value={choice} selected={choice === relationship}>{relationshipLabels[choice]}</option>
		{/each}
	</select>
</FormField>
