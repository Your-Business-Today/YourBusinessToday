<script lang="ts">
	import { inputClasses, quietButtonClasses } from '$lib/components/site/formStyles';

	let { action, view, search, placeholder, note }: { action: string; view: string; search: string; placeholder: string; note: string } =
		$props();
</script>

<form method="get" {action} class="flex flex-col gap-2 border-b border-line px-6 py-3">
	<div class="flex flex-wrap items-center gap-2">
		<input type="hidden" name="status" value={view} />
		<input type="search" name="search" value={search} {placeholder} aria-label={placeholder} class="{inputClasses} w-full min-w-0 sm:w-auto sm:flex-1" />
		<button type="submit" class={quietButtonClasses}>Search</button>
	</div>
	{#if note !== ''}
		<p class="text-sm text-ink-subtle">{note}</p>
	{/if}
</form>
