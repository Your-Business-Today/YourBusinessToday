<script lang="ts">
	let {
		item,
		note,
		goesWrong = null,
		isNotWord = false
	}: { item: string; note: string | null; goesWrong?: string | null; isNotWord?: boolean } = $props();

	const goesWrongLead = 'Goes wrong today.';
	const notWordMark = 'Not in the glossary';
</script>

<li class="flex flex-col gap-0.5">
	<span class="text-ink">{item}</span>
	{#if isNotWord}
		<span class="text-xs text-negative">{notWordMark}</span>
	{/if}
	{#if note !== null}
		<span class="text-sm text-ink-faint">{note}</span>
	{/if}
	{#if goesWrong !== null}
		<span class="text-sm text-ink-faint"><b class="font-semibold text-negative">{goesWrongLead}</b> {goesWrong}</span>
	{/if}
</li>
