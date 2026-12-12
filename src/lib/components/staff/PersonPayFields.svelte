<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { figuresThatMayBeNegative, payFigureLabels, payFigureNames, payLimits, type PayFigureName } from '$lib/data/staff/pay/payRules';
	import type { PayLine } from '$lib/data/staff/pay/payFigures';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let { person, filed }: { person: StaffMember; filed: PayLine | undefined } = $props();

	const penny = 1 / payLimits.penceInAPound;
	const fieldName = (figure: PayFigureName) => `${person.id}.${figure}`;
	const lowestOf = (figure: PayFigureName) => (figuresThatMayBeNegative.includes(figure) ? -payLimits.largestAmount : 0);
	const filedFigure = (figure: PayFigureName) => (filed === undefined ? '' : filed[figure]);
</script>

<fieldset class="grid gap-3 md:grid-cols-3">
	<legend class="mb-2 text-sm font-semibold">{person.fullName}</legend>
	{#each payFigureNames as figure (figure)}
		<FormField label={payFigureLabels[figure]}>
			<input type="number" name={fieldName(figure)} step={penny} min={lowestOf(figure)} max={payLimits.largestAmount} value={filedFigure(figure)} />
		</FormField>
	{/each}
</fieldset>
