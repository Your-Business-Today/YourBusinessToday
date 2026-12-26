<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields, phoneLineInputPatterns, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
	import CallHoursFields from './CallHoursFields.svelte';
	import LineChoiceField from './LineChoiceField.svelte';

	let { lines }: { lines: PhoneLine[] } = $props();
</script>

<form method="POST" action="?/savePutThrough" class="flex flex-col gap-4">
	<LineChoiceField {lines} />
	<FormField label="Who" hint="A name, or a phone such as the office phone. Adding a name already on the line changes it.">
		<input name={phoneLineFields.name} required maxlength={phoneLineLimits.longestName} />
	</FormField>
	<FormField label="Number they are rung on" hint="In international form, such as +447700900123.">
		<input type="tel" name={phoneLineFields.number} required pattern={phoneLineInputPatterns.internationalNumber} />
	</FormField>
	<FormField label="When to put callers through">
		<textarea name={phoneLineFields.whenToUse} required maxlength={phoneLineLimits.longestWhenToUse} rows="3"></textarea>
	</FormField>
	<FormField label="Their Your Business Today email" hint="The address they sign in with. Messages for them go on their to-do list; left empty, to the company’s first manager.">
		<input type="email" name={phoneLineFields.accountEmail} maxlength={phoneLineLimits.longestMailbox} />
	</FormField>
	<label class="flex items-start gap-2 text-sm text-ink-muted">
		<input type="checkbox" name={phoneLineFields.isRungFirst} />
		<span>Their phone rings first, before Ellie answers, in office hours</span>
	</label>
	<CallHoursFields />
	<div>
		<SubmitButton>Add them to the line</SubmitButton>
	</div>
</form>
