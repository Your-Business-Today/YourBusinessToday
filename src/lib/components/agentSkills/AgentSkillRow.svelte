<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import AgentSkillCadenceForm from './AgentSkillCadenceForm.svelte';
	import { agentSkillStandingTones } from './agentSkillStandingTones';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { lastRunWords, nextDueWords, standingWords } from '$lib/data/agentSkills/describeAgentSkillStanding';
	import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';

	let { skill }: { skill: AgentSkillOnProject } = $props();

	const { lastRun, standing } = $derived(skill);
	const nextDue = $derived(nextDueWords(standing));
	const setByLine = $derived(skill.cadenceSetAt === null ? 'The skill’s own starting cadence' : `Set by ${skill.cadenceSetBy || 'someone'}, ${formatBritishDate(skill.cadenceSetAt)}`);
</script>

<li class="flex flex-col gap-3 px-6 py-4">
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div class="flex min-w-0 flex-col gap-1">
			<div class="flex flex-wrap items-center gap-2">
				<h3 class="font-display text-base font-bold text-ink">{skill.title}</h3>
				<Badge label={standingWords(standing)} tone={agentSkillStandingTones[standing.kind]} />
			</div>
			<p class="max-w-3xl text-sm text-ink-subtle">{skill.purpose}</p>
		</div>
		<CopyTextButton text={skill.runPrompt} label="Copy prompt" />
	</div>
	<p class="text-sm text-ink">
		{lastRunWords(lastRun)}{#if nextDue !== ''}. {nextDue}{/if}
	</p>
	{#if lastRun !== null}
		<div class="flex flex-wrap items-center gap-2 text-sm text-ink">
			<span>{lastRun.outcome}</span>
			{#if lastRun.needsAttention}<Badge label="Needs attention" tone="warning" />{/if}
			{#if lastRun.reportUrl !== ''}<a href={lastRun.reportUrl} target="_blank" rel="noopener" class="font-semibold text-action hover:underline">Report</a>{/if}
		</div>
	{/if}
	<div class="flex flex-col gap-1">
		<AgentSkillCadenceForm skillKey={skill.key} cadence={skill.cadence} />
		<p class="text-xs text-ink-subtle">{setByLine}</p>
	</div>
</li>
