<script lang="ts">
	import InlineField from '$lib/components/site/InlineField.svelte';
	import { fibonacciStoryPoints } from '$lib/data/storyPoints';

	let { name, label, value }: { name: string; label: string; value: number } = $props();
</script>

<InlineField {label}>
	<select
		{name}
		{value}
		class="rounded border border-line bg-surface px-3 py-1.5 text-sm text-ink outline-none
			"
	>
		{#each fibonacciStoryPoints as points (points)}
			<option value={points}>{points}</option>
		{/each}
	</select>
</InlineField>
