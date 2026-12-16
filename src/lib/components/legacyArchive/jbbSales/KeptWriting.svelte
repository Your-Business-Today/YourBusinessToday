<script lang="ts">
	let { text, emptyMessage, note = '' }: { text: string; emptyMessage: string; note?: string } = $props();
</script>

<div class="px-6 py-4">
	{#if text.trim() === ''}
		<p class="text-sm text-ink-subtle italic">{emptyMessage}</p>
	{:else}
		<p class="text-sm whitespace-pre-wrap text-ink">{text}</p>
		{#if note !== ''}<p class="mt-4 text-xs text-ink-subtle">{note}</p>{/if}
	{/if}
</div>
