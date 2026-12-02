<script lang="ts">
	let { number, isStartHere }: { number: number; isStartHere: boolean } = $props();

	const toneClasses = $derived(isStartHere ? 'border-caution bg-caution/10 text-caution' : 'border-hairline text-chalk-subtle');
</script>

<span
	class={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-display text-[0.7rem] ${toneClasses}`}
	aria-hidden="true">{number}</span
>
