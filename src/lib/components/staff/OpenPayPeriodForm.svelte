<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
</script>

<form method="POST" action="?/openPeriod" class="grid gap-4 md:grid-cols-3">
	<FormField label="First day">
		<input type="date" name="firstDay" required />
	</FormField>
	<FormField label="Last day">
		<input type="date" name="lastDay" required />
	</FormField>
	<FormField label="Pay day">
		<input type="date" name="payDay" required />
	</FormField>
	<div><Button type="submit" look="primary">Open the period</Button></div>
</form>
