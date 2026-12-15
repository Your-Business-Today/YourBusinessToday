<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { confirmButtonClasses, inputClasses } from '$lib/components/site/formStyles';

	let { asAtDay }: { asAtDay: string } = $props();
</script>

<form method="get" class="flex flex-wrap items-end gap-3">
	<FormField label="As at">
		<input type="date" name="asAt" value={asAtDay} class={inputClasses} />
	</FormField>
	<button type="submit" class={confirmButtonClasses}>Show</button>
</form>
