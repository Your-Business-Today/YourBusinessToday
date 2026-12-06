<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	let { onSave, onExport }: { onSave: () => void; onExport: () => void } = $props();

	const confirmationMilliseconds = 2400;
	let hasJustSaved = $state(false);

	function save() {
		onSave();
		hasJustSaved = true;
		setTimeout(() => (hasJustSaved = false), confirmationMilliseconds);
	}

	const buttonClasses = `inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line
		px-3 text-sm whitespace-nowrap text-ink transition hover:border-action hover:text-action`;
</script>

<div class="grid grid-cols-2 gap-3">
	<button type="button" onclick={save} class={buttonClasses}>
		<LineIcon kind={hasJustSaved ? 'tick' : 'plus'} class="h-4 w-4 shrink-0" />
		<span>{#if hasJustSaved}Saved{:else}Save<span class="hidden @sm:inline">{' comparison'}</span>{/if}</span>
	</button>
	<button type="button" onclick={onExport} class={buttonClasses}>
		<LineIcon kind="arrowDown" class="h-4 w-4 shrink-0" /> Export
	</button>
</div>
<p class="sr-only" aria-live="polite">{hasJustSaved ? 'Saved to My comparisons' : ''}</p>
