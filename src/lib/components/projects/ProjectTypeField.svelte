<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';
	import type { ProjectType } from '$lib/data/projectTypes/projectType';

	let { projectTypes, selectedKey }: { projectTypes: ProjectType[]; selectedKey: string | null } = $props();

	const noTypeValue = '';
</script>

<SmallCapsField label="Type" class="max-w-48">
	<select name="projectType" value={selectedKey ?? noTypeValue} class={fieldClasses}>
		<option value={noTypeValue}>None</option>
		{#each projectTypes as projectType (projectType.key)}
			<option value={projectType.key}>{projectType.name}</option>
		{/each}
	</select>
</SmallCapsField>
