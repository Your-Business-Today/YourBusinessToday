<script lang="ts">
	import type { BoardContributionView } from '$lib/data/boardRoomViews';

	let { contribution }: { contribution: BoardContributionView } = $props();

	const heading = $derived(`${contribution.number}. ${contribution.speakerName}, round ${contribution.round}${contribution.correction}`);
</script>

<li class="flex flex-col gap-1 border-l-2 border-line-strong pl-3">
	<p class="text-sm font-medium break-words text-ink">{heading}: {contribution.stanceWords}</p>
	<p class="text-sm break-words whitespace-pre-wrap text-ink-muted">{contribution.words}</p>
	<p class="text-xs text-ink-subtle">{contribution.when}</p>
</li>
