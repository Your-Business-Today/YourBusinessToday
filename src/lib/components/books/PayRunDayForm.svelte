<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';

	let { payOn }: { payOn: string } = $props();
</script>

<form method="GET" class="flex flex-wrap items-end gap-3 p-6">
	<FormField label="Pay on" hint="The approved bills due by this day are listed.">
		<input type="date" name="payOn" value={payOn} required />
	</FormField>
	<Button type="submit">List the bills due</Button>
</form>
