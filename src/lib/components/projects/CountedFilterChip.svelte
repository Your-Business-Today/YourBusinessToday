<script lang="ts">
	import { filterChipClasses } from './filterChipClasses';

	export type CountTone = 'attention' | 'plain';

	let {
		label,
		title,
		count,
		countTone,
		isSelected,
		onToggle
	}: {
		label: string;
		title: string;
		count: number;
		countTone: CountTone;
		isSelected: boolean;
		onToggle: () => void;
	} = $props();

	const countClasses: Record<CountTone, string> = {
		attention: 'border border-line-strong bg-surface text-negative',
		plain: 'bg-raised text-ink'
	};
</script>

<button
	type="button"
	aria-pressed={isSelected}
	onclick={onToggle}
	{title}
	class={filterChipClasses(isSelected)}
>
	{label}
	{#if count > 0}
		<span class={`ml-1 rounded px-1.5 font-display text-xs ${countClasses[countTone]}`}>
			{count}
		</span>
	{/if}
</button>
