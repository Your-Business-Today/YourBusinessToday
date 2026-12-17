<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { TypedBox } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { box, given, hint }: { box: TypedBox; given: Record<string, string[]>; hint: string } = $props();

	const typed = $derived(given[box.key] ?? []);
</script>

<FormField label={box.label} {hint}>
	<input type="text" name={box.key} maxlength={box.longest} value={typed[0] ?? ''} />
</FormField>
