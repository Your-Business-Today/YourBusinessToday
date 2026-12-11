<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';

	let { costCentres, chosen }: { costCentres: { id: string; name: string }[]; chosen: string } = $props();
</script>

<form method="GET" class="flex flex-wrap items-end gap-2 pb-4">
	<FormField label="Show">
		<select name="costCentre" value={chosen}>
			<option value="">The whole company</option>
			{#each costCentres as centre (centre.id)}
				<option value={centre.id}>{centre.name} alone</option>
			{/each}
		</select>
	</FormField>
	<Button type="submit">Show</Button>
</form>
