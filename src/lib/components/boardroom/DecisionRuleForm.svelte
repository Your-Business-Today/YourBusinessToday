<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { allDecisionAgreements, type DecisionRule } from '$lib/data/boardroomDecision';
	import { boardDecisionLimits } from '$lib/data/boardroomDecisionRules';
	import { decisionRuleFields } from '$lib/data/decisionRuleForm';
	import { agreementChoiceWords } from '$lib/data/describeDecisionRule';

	let { rule }: { rule: DecisionRule } = $props();

	const tracker = new FormTracker();
</script>

<details>
	<summary class="cursor-pointer text-sm font-medium text-ink hover:text-action">Our articles say otherwise</summary>
	<form method="POST" action="?/recordDecisionRule" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="mt-3 flex flex-col gap-3">
		<FormField label="Directors who must take part">
			<input
				type="number"
				name={decisionRuleFields.quorum}
				value={rule.quorum}
				required
				step="1"
				min={boardDecisionLimits.smallestQuorum}
				max={boardDecisionLimits.largestQuorum}
			/>
		</FormField>
		<FormField label="What carries a decision">
			<select name={decisionRuleFields.agreement} value={rule.agreement} required>
				{#each allDecisionAgreements as agreement (agreement)}
					<option value={agreement}>{agreementChoiceWords[agreement]}</option>
				{/each}
			</select>
		</FormField>
		<label class="flex items-center gap-2 text-sm text-ink">
			<input type="checkbox" name={decisionRuleFields.chairHasCastingVote} checked={rule.hasChairCastingVote} class="size-4 accent-action" />
			The chair has a casting vote when the votes are equal
		</label>
		<FormField label="Where the articles say this" hint="Such as Article 12">
			<input name={decisionRuleFields.articlesReference} value={rule.articlesReference ?? ''} required maxlength={boardDecisionLimits.longestArticlesReference} />
		</FormField>
		<p class="text-xs text-ink-subtle">Kept for every meeting of this board. Decisions already put keep the rule they were put with.</p>
		<FormErrorNote message={tracker.errorMessage} />
		<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Record the rule</Button></div>
	</form>
</details>
