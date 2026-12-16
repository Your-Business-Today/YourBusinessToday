<script lang="ts">
	import { monthMarksOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import { ganttEyebrowClasses } from './ganttStyles';

	let { ruler }: { ruler: ProgrammeRuler } = $props();
</script>

<div class="mb-1 grid grid-cols-[240px_1fr] border-b border-line-strong pb-1">
	<div class={ganttEyebrowClasses}>Task</div>
	<div class="relative h-5">
		{#each monthMarksOf(ruler) as month (month.label)}
			<span class="absolute top-0 border-l border-line pl-1 text-xs text-ink-subtle" style={month.style}>{month.label}</span>
		{/each}
	</div>
</div>
