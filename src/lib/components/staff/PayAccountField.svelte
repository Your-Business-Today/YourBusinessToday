<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { PayAccountChoice } from '$lib/server/staff/payBooks/readPayAccountChoices';

	let { name, label, options, chosen }: { name: string; label: string; options: PayAccountChoice[]; chosen: string | undefined } = $props();
</script>

<FormField {label}>
	<select {name} value={chosen ?? ''} required>
		<option value="" disabled>Choose an account</option>
		{#each options as option (option.id)}
			<option value={option.id}>{option.code} {option.name}</option>
		{/each}
	</select>
</FormField>
