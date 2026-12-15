<script lang="ts">
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedEstimate } from '$lib/legacyArchives/jbb/sales/archivedEstimate';

	let { estimate }: { estimate: ArchivedEstimate } = $props();
</script>

<div class="flex flex-col gap-2 px-6 py-4">
	<h2 class="text-base font-semibold text-ink">3D model</h2>
	<p class="text-sm text-ink-subtle">The model is not drawn here; its stored definition is kept as the portal saved it.</p>
	<p class="text-sm text-ink">Read from: {keptTextOf(estimate.houseModelSource)} · set {keptDateOf(estimate.houseModelSetAt)}</p>
	<details>
		<summary class="cursor-pointer text-sm text-action">The stored definition</summary>
		<pre class="mt-2 max-h-96 overflow-auto rounded bg-raised p-3 text-xs whitespace-pre-wrap text-ink">{estimate.houseModel}</pre>
	</details>
</div>
