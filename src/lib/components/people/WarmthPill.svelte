<script lang="ts">
	import { warmthLabels, type Warmth } from '$lib/data/contactProfileFields';

	let { warmth }: { warmth: Warmth } = $props();

	const toneClasses: Record<Warmth, string> = {
		cold: 'border-line text-ink-subtle',
		warm: 'border-caution text-caution',
		hot: 'border-negative text-negative'
	};
</script>

<span class={`rounded border px-3 py-0.5 text-xs whitespace-nowrap ${toneClasses[warmth]}`}>
	{warmthLabels[warmth]}
</span>
