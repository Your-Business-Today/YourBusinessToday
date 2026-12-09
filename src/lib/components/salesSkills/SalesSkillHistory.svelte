<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { classesForButton } from '$lib/components/site/buttonClasses';
	import { salesSkillFields } from '$lib/data/salesSkills/salesSkillRules';
	import { savedLineOf } from '$lib/data/salesSkills/salesSkillSavedLine';
	import type { SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';

	let { versions }: { versions: SalesSkillVersion[] } = $props();

	const restoreButton = classesForButton({ look: 'secondary', size: 'small', isDestructive: false, isIconOnly: false });
</script>

{#if versions.length > 0}
	<details class="flex flex-col gap-2">
		<summary class="cursor-pointer text-sm font-semibold text-ink-subtle">Earlier wordings ({versions.length})</summary>
		<ul class="flex flex-col divide-y divide-line">
			{#each versions as version (version.id)}
				<li class="flex flex-col gap-2 py-3">
					<div class="flex items-center justify-between gap-3">
						<span class="text-xs text-ink-faint">{savedLineOf(version)}</span>
						<form method="POST" action="?/restore">
							<input type="hidden" name={salesSkillFields.versionId} value={version.id} />
							<SubmitButton class={restoreButton} savingLabel="Putting back…">Put this back</SubmitButton>
						</form>
					</div>
					<p class="whitespace-pre-line text-sm text-ink-muted">{version.wording}</p>
				</li>
			{/each}
		</ul>
	</details>
{/if}
