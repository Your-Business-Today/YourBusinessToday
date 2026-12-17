<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
	import LineChoiceField from './LineChoiceField.svelte';

	let { lines }: { lines: PhoneLine[] } = $props();
</script>

<form method="POST" action="?/addClosure" class="flex flex-col gap-4">
	<LineChoiceField {lines} />
	<FormField label="First day closed">
		<input type="date" name={phoneLineFields.firstDay} required />
	</FormField>
	<FormField label="Last day closed" hint="The same as the first for a single day.">
		<input type="date" name={phoneLineFields.lastDay} required />
	</FormField>
	<FormField label="Why it is closed" hint="Such as Christmas shutdown.">
		<input name={phoneLineFields.reason} required maxlength={phoneLineLimits.longestClosureReason} />
	</FormField>
	<div>
		<SubmitButton>Close the line on those days</SubmitButton>
	</div>
</form>
