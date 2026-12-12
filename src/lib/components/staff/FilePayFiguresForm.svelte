<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import PersonPayFields from './PersonPayFields.svelte';
	import { payLimits } from '$lib/data/staff/pay/payRules';
	import type { PayLine } from '$lib/data/staff/pay/payFigures';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let { people, lastFiled }: { people: StaffMember[]; lastFiled: PayLine[] } = $props();

	const filedByPerson = $derived(new Map(lastFiled.map((line) => [line.staffMemberId, line])));
</script>

<form method="POST" action="?/fileFigures" class="flex flex-col gap-6">
	<p class="text-sm text-ink-subtle">Type each person’s figures from the payroll report. Leave someone blank if they were not paid this period.</p>
	{#each people as person (person.id)}
		<PersonPayFields {person} filed={filedByPerson.get(person.id)} />
	{/each}
	<FormField label="Why it is filed again" hint="For a correction">
		<input name="note" maxlength={payLimits.note} />
	</FormField>
	<div><Button type="submit" look="primary">File the figures</Button></div>
</form>
