<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { RegisterChoice } from '$lib/data/renewalsRegister/renewalEntry';

	let { label, name, choices, value, isRequired = false }: { label: string; name: string; choices: RegisterChoice[]; value: string; isRequired?: boolean } = $props();
</script>

<FormField {label}>
	<select {name} {value} required={isRequired}>
		<option value="">{isRequired ? 'Choose…' : 'None yet'}</option>
		{#each choices as choice (choice.id)}
			<option value={choice.id}>{choice.label}</option>
		{/each}
	</select>
</FormField>
