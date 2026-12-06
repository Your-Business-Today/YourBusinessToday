<script lang="ts">
	import InlineField from '$lib/components/site/InlineField.svelte';
	import { taxYearNames } from '$lib/data/taxCalculator/taxYearRules';
	import type { TaxYearName } from '$lib/data/taxCalculator/taxRuleTypes';

	let { taxYear = $bindable() }: { taxYear: TaxYearName } = $props();
</script>

<InlineField label="Tax year" class="gap-3 text-sm text-ink-muted">
	<select bind:value={taxYear} class="min-h-11 rounded-md border border-line bg-surface px-4 font-medium text-ink outline-none ">
		{#each taxYearNames as name (name)}
			<option value={name}>{name.replace('/', ' / ')}</option>
		{/each}
	</select>
</InlineField>
