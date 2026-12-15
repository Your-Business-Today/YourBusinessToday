<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import type { AuditTrailFilters } from '$lib/legacyArchives/jbb/communications/auditTrail';

	type Option = { value: string; label: string };

	let { filters, eventTypes, projects }: { filters: AuditTrailFilters; eventTypes: Option[]; projects: Option[] } = $props();
</script>

<form method="GET" class="flex flex-wrap items-end gap-2">
	{#if filters.pathway !== null}<input type="hidden" name="pathway" value={filters.pathway} />{/if}
	<FormField label="Event">
		<select name="event" value={filters.eventType}>
			<option value="">All events</option>
			{#each eventTypes as option (option.value)}<option value={option.value}>{option.label}</option>{/each}
		</select>
	</FormField>
	<FormField label="Project">
		<select name="project" value={filters.projectId}>
			<option value="">All projects</option>
			{#each projects as option (option.value)}<option value={option.value}>{option.label}</option>{/each}
		</select>
	</FormField>
	<button type="submit" class={quietButtonClasses}>Filter</button>
</form>
