<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { breachDecisionLabels, breachDecisions, dataBreachLimits } from '$lib/data/dataBreaches/dataBreachRules';
	import type { BreachRecord } from '$lib/data/dataBreaches/dataBreach';

	let { record, refusal = '' }: { record: BreachRecord; refusal?: string } = $props();
</script>

<DashboardPanel title="Whether to tell the ICO" isPadded errorMessage={refusal}>
	<ul class="flex flex-col gap-2 text-sm">
		{#each record.decisions as decision (decision.id)}
			<li class="text-ink">
				<span class="font-semibold">{breachDecisionLabels[decision.decision]}</span>{decision.toldIcoAt === null ? '' : `, told ${formatUkDayAndTime(decision.toldIcoAt)}`}: {decision.reason}
				<span class="block text-xs text-ink-subtle">Decided {formatUkDayAndTime(decision.decidedAt)} by {decision.decidedByName}</span>
			</li>
		{/each}
	</ul>
	<form method="POST" action="?/decide" class="mt-4 grid gap-3 md:grid-cols-2">
		<FormField label="Decision">
			<select name="decision" required>
				{#each breachDecisions as decision (decision)}
					<option value={decision}>{breachDecisionLabels[decision]}</option>
				{/each}
			</select>
		</FormField>
		<FormField label="When the ICO was told" hint="Only when it was reported. On a UK clock.">
			<input type="datetime-local" name="toldIcoAt" />
		</FormField>
		<FormField label="Why" class="md:col-span-2">
			<textarea name="reason" rows="3" maxlength={dataBreachLimits.longestReason} required></textarea>
		</FormField>
		<div><Button type="submit" look="primary">Keep the decision</Button></div>
	</form>
</DashboardPanel>
