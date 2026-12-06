<script lang="ts">
	let { number, isStartHere }: { number: number; isStartHere: boolean } = $props();

	const toneClasses = $derived(isStartHere ? 'border-caution bg-caution-ground text-caution' : 'border-line text-ink-subtle');
</script>

<span
	class={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-display text-xs ${toneClasses}`}
	aria-hidden="true">{number}</span
>
