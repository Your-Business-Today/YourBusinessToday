<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { noFindingUsed, researchTopicLabels, researchTopicOrder } from '$lib/data/prospectResearch/researchTopics';

	let { paragraph }: { paragraph: string } = $props();

	const previewLength = 60;
	const preview = $derived(paragraph.length > previewLength ? `${paragraph.slice(0, previewLength)}…` : paragraph);
	const choices = [{ value: noFindingUsed, label: 'None' }, ...researchTopicOrder.map((topic) => ({ value: topic, label: researchTopicLabels[topic] }))];
</script>

<FormField label={preview}>
	<select name="paragraphFinding">
		{#each choices as choice (choice.value)}
			<option value={choice.value}>{choice.label}</option>
		{/each}
	</select>
</FormField>
