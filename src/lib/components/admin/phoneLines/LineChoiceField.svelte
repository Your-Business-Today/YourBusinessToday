<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';

	let { lines }: { lines: PhoneLine[] } = $props();
</script>

<FormField label="Line">
	<select name={phoneLineFields.lineCode} required class="w-full min-w-0">
		{#each lines as line (line.id)}
			<option value={line.lineCode}>{line.name}</option>
		{/each}
	</select>
</FormField>
