<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { directoryCategoryChoices } from '$lib/legacyArchives/jbb/directory/directoryCategories';
	import { DirectoryQuery, everyStanding, type DirectoryFilters } from '$lib/legacyArchives/jbb/directory/directoryFilters';

	let { filters, countText }: { filters: DirectoryFilters; countText: string } = $props();
</script>

<form method="GET" class="flex flex-wrap items-end gap-2">
	{#if filters.standing !== everyStanding}<input type="hidden" name={DirectoryQuery.standing} value={filters.standing} />{/if}
	<FormField label="Search" class="min-w-56 grow">
		<input type="search" name={DirectoryQuery.search} value={filters.search} placeholder="Company, trade, contact, town…" />
	</FormField>
	<FormField label="Type">
		<select name={DirectoryQuery.category} value={filters.category}>
			<option value="">All types</option>
			{#each directoryCategoryChoices as choice (choice.value)}<option value={choice.value}>{choice.label}</option>{/each}
		</select>
	</FormField>
	<button type="submit" class={quietButtonClasses}>Filter</button>
	<p class="pb-2.5 text-sm whitespace-nowrap text-ink-subtle">{countText}</p>
</form>
