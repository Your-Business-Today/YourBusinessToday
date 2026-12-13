<script lang="ts">
	let {
		day,
		when,
		title,
		detail,
		tag = undefined,
		isNext = false
	}: { day: string; when: string; title: string; detail: string; tag?: string; isNext?: boolean } = $props();
</script>

<li class={`flex gap-4 border-b border-line py-4 ${isNext ? 'text-action' : ''}`} data-key-date={title}>
	<p class="flex w-20 shrink-0 flex-col">
		<b class="font-display text-2xl font-medium">{day}</b>
		<span class="text-xs text-ink-subtle">{when}</span>
	</p>
	<div class="flex min-w-0 flex-col gap-1">
		<h3 class="font-medium text-ink">{title}</h3>
		{#if tag !== undefined}<span class="self-start rounded-sm bg-information-ground px-2 py-1 text-xs text-information">{tag}</span>{/if}
		<p class="text-sm text-ink-muted">{detail}</p>
	</div>
</li>
