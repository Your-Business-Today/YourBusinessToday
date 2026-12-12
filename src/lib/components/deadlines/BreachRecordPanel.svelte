<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { dataBreachLimits } from '$lib/data/dataBreaches/dataBreachRules';
	import type { BreachRecord } from '$lib/data/dataBreaches/dataBreach';

	let { record, refusal = '' }: { record: BreachRecord; refusal?: string } = $props();
</script>

<DashboardPanel title="What was recorded" isPadded errorMessage={refusal}>
	<dl class="flex flex-col gap-3 text-sm">
		<div><dt class="font-semibold text-ink-subtle">What happened</dt><dd class="whitespace-pre-line text-ink">{record.whatHappened}</dd></div>
		<div><dt class="font-semibold text-ink-subtle">Who is affected</dt><dd class="whitespace-pre-line text-ink">{record.whoIsAffected}</dd></div>
		<div><dt class="font-semibold text-ink-subtle">Recorded</dt><dd class="text-ink">{formatUkDayAndTime(record.recordedAt)} by {record.recordedByName}</dd></div>
		{#each record.corrections as correction (correction.id)}
			<div><dt class="font-semibold text-ink-subtle">Correction, {formatUkDayAndTime(correction.addedAt)} by {correction.addedByName}</dt><dd class="whitespace-pre-line text-ink">{correction.correction}</dd></div>
		{/each}
	</dl>
	<form method="POST" action="?/correct" class="mt-4 flex flex-col gap-3">
		<FormField label="Add a correction" hint="The record is never rewritten: what you add is kept beside it.">
			<textarea name="correction" rows="3" maxlength={dataBreachLimits.longestCorrection} required></textarea>
		</FormField>
		<div><Button type="submit">Add correction</Button></div>
	</form>
</DashboardPanel>
