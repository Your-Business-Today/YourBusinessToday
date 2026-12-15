<script lang="ts">
	import type { BidPackageDetail } from '$lib/legacyArchives/jbb/bidPackages/bidPackageDetail';

	let { detail }: { detail: BidPackageDetail } = $props();

	const { bidPackage, closedNote, summaryLines } = $derived(detail);
</script>

{#if closedNote !== ''}<p class="text-sm text-ink-subtle">{closedNote}</p>{/if}
{#if bidPackage.isMaterialsApplicable}<p class="text-sm text-ink-subtle">Materials apply — the invite asks tenderers whether they supply their own.</p>{/if}
<section class="flex flex-col gap-2">
	<h2 class="text-base font-semibold text-ink">Specification summary</h2>
	{#if summaryLines.length === 0}
		<p class="text-sm text-ink-subtle">No summary yet.</p>
	{:else}
		<ul class="list-disc pl-5 text-sm text-ink">
			{#each summaryLines as line, index (index)}<li>{line}</li>{/each}
		</ul>
	{/if}
</section>
