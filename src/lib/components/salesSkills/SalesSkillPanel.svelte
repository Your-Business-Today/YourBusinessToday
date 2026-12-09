<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { salesSkillFields, salesSkillLimits } from '$lib/data/salesSkills/salesSkillRules';
	import { savedLineOf } from '$lib/data/salesSkills/salesSkillSavedLine';
	import type { SalesSkill } from '$lib/data/salesSkills/salesSkillVersion';
	import SalesSkillHistory from './SalesSkillHistory.svelte';

	let { skill }: { skill: SalesSkill } = $props();

	const [latest, ...earlier] = $derived(skill.history);
</script>

<DashboardPanel title={skill.title} isPadded>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-ink-muted">{skill.purpose}</p>
		<form method="POST" action="?/save" class="flex flex-col gap-3">
			<input type="hidden" name={salesSkillFields.key} value={skill.key} />
			<FormField label="Wording" hint={savedLineOf(latest)}>
				<textarea name={salesSkillFields.wording} required maxlength={salesSkillLimits.longestWording} rows="16" value={skill.wording}
				></textarea>
			</FormField>
			<div>
				<SubmitButton>Save the wording</SubmitButton>
			</div>
		</form>
		<SalesSkillHistory versions={earlier} />
	</div>
</DashboardPanel>
