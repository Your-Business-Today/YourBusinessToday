<script lang="ts">
	let { fontSize = 20, isOnBand = false }: { fontSize?: number; isOnBand?: boolean } = $props();

	const lettersTone = $derived(isOnBand ? 'text-band-ink' : 'text-ink');
	const fullStopTone = $derived(isOnBand ? 'text-mark-on-band' : 'text-mark');
</script>

<span
	class={`font-display leading-none font-bold tracking-tight ${lettersTone}`}
	style:font-size={`${fontSize}px`}
	aria-label="Your Business Today"
>
	YBT<span class={fullStopTone}>.</span>
</span>
