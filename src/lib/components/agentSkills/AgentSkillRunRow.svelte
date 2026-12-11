<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';

	let { run, skillTitle }: { run: AgentSkillRun; skillTitle: string } = $props();
</script>

<li class="flex flex-col gap-1 px-6 py-3 text-sm">
	<p class="text-ink-subtle">{formatUkDateTime(run.runAt)} · {skillTitle} · {run.runByName || 'someone'}</p>
	<div class="flex flex-wrap items-center gap-2 text-ink">
		<span>{run.outcome}</span>
		{#if run.needsAttention}<Badge label="Needs attention" tone="warning" />{/if}
		{#if run.reportUrl !== ''}<a href={run.reportUrl} target="_blank" rel="noopener" class="font-semibold text-action hover:underline">Report</a>{/if}
	</div>
</li>
