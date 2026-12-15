<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';

	let { month }: { month: string } = $props();
</script>

<form method="GET" class="flex flex-wrap items-end gap-3 p-6">
	<FormField label="Month" hint="The bills dated in this month are read.">
		<input type="month" name="month" value={month} required />
	</FormField>
	<Button type="submit">Show the month</Button>
</form>
