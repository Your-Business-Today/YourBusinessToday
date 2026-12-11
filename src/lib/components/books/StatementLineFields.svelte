<script lang="ts">
	import { statementLimits, statementLineKindLabels, statementLineKinds } from '$lib/data/books/statements/statementRules';

	let { row }: { row: number } = $props();
</script>

<div class="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label={`Line ${row + 1}`}>
	<input type="date" name="lineOn" aria-label="Day" />
	<select name="kind" aria-label="Kind">
		{#each statementLineKinds as kind (kind)}
			<option value={kind}>{statementLineKindLabels[kind]}</option>
		{/each}
	</select>
	<input type="text" name="reference" maxlength={statementLimits.longestReference} placeholder="Reference" aria-label="Reference" />
	<input type="number" name="amount" min="0.01" step="0.01" placeholder="Amount" aria-label="Amount" />
</div>
