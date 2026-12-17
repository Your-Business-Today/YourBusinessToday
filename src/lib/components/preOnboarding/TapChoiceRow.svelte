<script lang="ts">
	let { name, choice, isMultiple, isChecked }: { name: string; choice: string; isMultiple: boolean; isChecked: boolean } = $props();
</script>

<label
	class="group flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-md border border-line bg-surface px-4 py-3 text-ink transition
		hover:border-line-strong has-[:checked]:border-action has-[:checked]:bg-information-ground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
>
	{#if isMultiple}
		<input class="sr-only" type="checkbox" {name} value={choice} checked={isChecked} />
	{:else}
		<input class="sr-only" type="radio" {name} value={choice} checked={isChecked} />
	{/if}
	<span>{choice}</span>
	<span class="invisible font-semibold text-action group-has-[:checked]:visible" aria-hidden="true">✓</span>
</label>
