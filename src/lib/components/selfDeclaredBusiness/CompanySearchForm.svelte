<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { openingFields, openingLimits } from '$lib/data/selfDeclaredBusiness/openingRules';
	import { returnPathField } from '$lib/data/returnPathField';

	let { companyQuery, returnPath }: { companyQuery: string; returnPath: string } = $props();
</script>

<form method="GET" class="flex flex-col gap-4">
	<FormField label="Your company's name or number">
		<input name={openingFields.companyQuery} value={companyQuery} maxlength={openingLimits.longestCompanyName} required />
	</FormField>
	{#if returnPath !== ''}
		<input type="hidden" name={returnPathField} value={returnPath} />
	{/if}
	<Button type="submit" look="secondary">Search Companies House</Button>
</form>
