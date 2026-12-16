<script lang="ts">
	import { LeadStages, stageLadder, stageNameOf } from '$lib/legacyArchives/jbb/sales/leadStageWords';
	import type { ArchivedLead } from '$lib/legacyArchives/jbb/sales/archivedLead';

	let { lead }: { lead: ArchivedLead } = $props();

	const rungs = stageLadder.filter((stage) => stage !== LeadStages.won);
	const rungClasses = 'rounded border px-3 py-2 text-sm';
	const currentClasses = 'border-action bg-raised font-medium text-ink';
	const otherClasses = 'border-line text-ink-subtle';
</script>

<div class="flex flex-col gap-3 px-6 py-4">
	<h2 class="text-base font-semibold text-ink">Stage</h2>
	<p class="text-sm text-ink-subtle">{lead.stageMeaning}</p>
	{#if lead.stage === LeadStages.won}
		<p class="text-sm text-ink-subtle">Won leads stay put — the project carries on from here.</p>
	{:else}
		<ol class="flex flex-col gap-1.5">
			{#each rungs as stage (stage)}
				<li class="{rungClasses} {stage === lead.stage ? currentClasses : otherClasses}">
					{stageNameOf(stage)}
					{#if stage === lead.stage}<span class="ml-2 text-xs text-ink-subtle">current</span>{/if}
				</li>
			{/each}
		</ol>
	{/if}
</div>
