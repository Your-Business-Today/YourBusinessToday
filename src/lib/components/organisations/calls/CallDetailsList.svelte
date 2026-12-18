<script lang="ts">
	let { details }: { details: Record<string, unknown> } = $props();

	const entries = $derived(Object.entries(details));

	function shownValue(value: unknown): string {
		return typeof value === 'string' ? value : JSON.stringify(value);
	}
</script>

{#if entries.length > 0}
	<dl class="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
		{#each entries as [field, value] (field)}
			<dt class="font-medium text-ink-subtle">{field}</dt>
			<dd class="min-w-0 wrap-anywhere text-ink">{shownValue(value)}</dd>
		{/each}
	</dl>
{:else}
	<p class="text-sm text-ink-subtle">The voice agent noted no call details.</p>
{/if}
