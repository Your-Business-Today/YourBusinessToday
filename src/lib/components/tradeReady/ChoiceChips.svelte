<script lang="ts" generics="Key extends string">
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';

	let {
		label,
		choices,
		hint = '',
		picked,
		onPick
	}: { label: string; hint?: string; choices: [Key, Choice][]; picked: Key | undefined; onPick: (key: Key) => void } = $props();

	const chipClasses = `flex min-h-11 min-w-24 flex-1 flex-col items-start justify-center rounded-md border border-line bg-page px-4 py-2
		text-left text-base font-semibold transition hover:border-line-strong aria-pressed:border-action aria-pressed:bg-information-ground`;
</script>

<div class="flex flex-col gap-2">
	<span class="text-sm font-semibold text-ink-subtle">{label}</span>
	{#if hint !== ''}<span class="text-xs font-medium text-ink-faint">{hint}</span>{/if}
	<div class="flex flex-wrap gap-2" role="group" aria-label={label}>
		{#each choices as [key, choice] (key)}
			<button type="button" class={chipClasses} aria-pressed={key === picked} data-chip={key} onclick={() => onPick(key)}>
				{choice.label}
				{#if choice.detail !== ''}<small class="text-xs font-normal text-ink-subtle">{choice.detail}</small>{/if}
			</button>
		{/each}
	</div>
</div>
