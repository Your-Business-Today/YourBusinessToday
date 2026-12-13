<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';

	let { label, hint = '', id, value = $bindable() }: { label: string; hint?: string; id: string; value: string } = $props();
</script>

<FormField {label} {hint}>
	<input {id} bind:value type="text" inputmode="decimal" autocomplete="off" class="min-h-11 font-mono" />
</FormField>
