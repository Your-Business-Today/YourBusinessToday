<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { ideaFields } from '$lib/data/ideas/validateIdea';
	import { ideaCategories, ideaCategoryLabels, type IdeaCategory } from '$lib/data/ideas/ideaRules';

	let { chosenCategory = null }: { chosenCategory?: IdeaCategory | null } = $props();
</script>

<FormField label="Category" hint="The kind of software it would be">
	<select name={ideaFields.category} required value={chosenCategory ?? ''}>
		<option value="" disabled>Choose a category</option>
		{#each ideaCategories as category (category)}
			<option value={category}>{ideaCategoryLabels[category]}</option>
		{/each}
	</select>
</FormField>
