<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { classesForButton } from '$lib/components/site/buttonClasses';
	import { salesSkillFields } from '$lib/data/salesSkills/salesSkillRules';
	import { savedLineOf } from '$lib/data/salesSkills/salesSkillSavedLine';
	import type { SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';

	let { version }: { version: SalesSkillVersion } = $props();

	const restoreButton = classesForButton({ look: 'secondary', size: 'small', isDestructive: false, isIconOnly: false });
</script>

<li class="flex flex-col gap-2 py-3">
	<form method="POST" action="?/restore" class="flex items-center justify-between gap-3">
		<span class="text-xs text-ink-faint">{savedLineOf(version)}</span>
		<input type="hidden" name={salesSkillFields.versionId} value={version.id} />
		<SubmitButton class={restoreButton} savingLabel="Putting back…">Put this back</SubmitButton>
	</form>
	<p class="whitespace-pre-line text-sm text-ink-muted">{version.wording}</p>
</li>
