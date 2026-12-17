<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { businessSearchKeys } from '$lib/data/businessProfiles/businessesPages';
	import { businessProfileLimits as limits } from '$lib/data/businessProfiles/businessProfileLimits';
	import { businessesWords } from './businessesWords';

	let { skill, place }: { skill: string; place: string } = $props();
</script>

<form method="GET" role="search" class="flex flex-wrap items-end gap-3">
	<FormField label="Trade">
		<input name={businessSearchKeys.skill} required maxlength={limits.longestSkill} value={skill} placeholder="builder" />
	</FormField>
	<FormField label="Town or postcode">
		<input name={businessSearchKeys.place} required maxlength={limits.longestAreaServed} value={place} placeholder="London" />
	</FormField>
	<Button type="submit">{businessesWords.find}</Button>
</form>
