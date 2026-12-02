<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { answerKinds, type AnswerField } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { field, given }: { field: AnswerField; given: string } = $props();
</script>

<FormField label={field.label}>
	{#if field.kind === answerKinds.number}
		<input type="number" name={field.key} min="0" max={field.most} step="1" inputmode="numeric" value={given} />
	{:else if field.kind === answerKinds.choice}
		<select name={field.key} value={given}>
			<option value="">Rather not say</option>
			{#each field.choices as choice (choice)}<option value={choice}>{choice}</option>{/each}
		</select>
	{:else}
		<input type="text" name={field.key} maxlength={field.longest} value={given} />
	{/if}
</FormField>
