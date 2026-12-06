<script lang="ts">
	import { stationStates, type BatonStation } from './batonStations';

	let { station, accent }: { station: BatonStation; accent: string } = $props();

	const holdingClasses: Record<string, string> = {
		signal: 'border-negative bg-negative-ground text-negative ring-4 ring-negative',
		caution: 'border-caution bg-caution-ground text-caution ring-4 ring-caution',
		go: 'border-positive bg-positive-ground text-positive ring-4 ring-positive',
		hairline: 'border-line text-ink-subtle'
	};
	const stateClasses = $derived.by(() => {
		if (station.state === stationStates.holding) return `${holdingClasses[accent]} animate-pulse`;
		if (station.state === stationStates.spoke) return 'border-line-strong bg-surface text-ink';
		if (station.state === stationStates.next) return 'border-dashed border-line text-ink-faint';
		return 'border-line text-ink-faint';
	});
	const mark = $derived(station.isClaude ? '✦' : station.label.charAt(0).toUpperCase());
	const caption = $derived.by(() => {
		if (station.state === stationStates.holding) return 'has it';
		if (station.state === stationStates.spoke) return 'spoke';
		if (station.state === stationStates.next) return 'next';
		return '';
	});
</script>

<li class="flex w-24 shrink-0 flex-col items-center gap-1 text-center">
	<span
		class={`grid h-9 w-9 place-items-center rounded-full border font-display text-sm transition
			${stateClasses}`}
	>
		{mark}
	</span>
	<span class="w-full truncate text-xs text-ink-muted" title={station.label}>{station.label}</span>
	{#if caption !== ''}
		<span class="font-display text-xs text-ink-faint">
			{caption}
		</span>
	{/if}
</li>
