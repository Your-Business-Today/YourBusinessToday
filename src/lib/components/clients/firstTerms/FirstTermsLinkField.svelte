<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';

	let { address }: { address: string } = $props();
</script>

<FormField label="The lead's link" hint="Copy it and send it to the lead yourself. The lead accepts on it. Nobody can accept for them.">
	<input value={address} readonly />
</FormField>
