<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { dataBreachLimits } from '$lib/data/dataBreaches/dataBreachRules';
	import { recordBreachTitle } from './breachLogWords';

	let { refusal = '', typed = {} }: { refusal?: string; typed?: Record<string, unknown> } = $props();

	const typedText = (field: string) => String(typed[field] ?? '');
</script>

<DashboardPanel title={recordBreachTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/record" class="flex flex-col gap-4">
		<FormField label="When it was found" hint="On a UK clock. The 72 hours run from this moment.">
			<input type="datetime-local" name="foundAt" value={typedText('foundAt')} required />
		</FormField>
		<FormField label="What happened">
			<textarea name="whatHappened" rows="5" maxlength={dataBreachLimits.longestWhatHappened} required>{typedText('whatHappened')}</textarea>
		</FormField>
		<FormField label="Who is affected" hint="Whose data, what kind, and roughly how many people.">
			<textarea name="whoIsAffected" rows="3" maxlength={dataBreachLimits.longestWhoIsAffected} required>{typedText('whoIsAffected')}</textarea>
		</FormField>
		<div><Button type="submit" look="primary">Record</Button></div>
	</form>
</DashboardPanel>
