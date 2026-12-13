<script lang="ts">
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { label, detail, amount, isWarning = false }: { label: string; detail: string; amount: number; isWarning?: boolean } = $props();
</script>

<p class={['flex items-start justify-between gap-4 border-t border-line pt-3', isWarning && 'text-negative']}>
	<span class="flex flex-col">
		<span class="font-medium">{label}</span>
		{#if detail !== ''}<span class="text-sm text-ink-subtle">{detail}</span>{/if}
	</span>
	<b class="font-mono whitespace-nowrap">{formatPounds(amount)}</b>
</p>
