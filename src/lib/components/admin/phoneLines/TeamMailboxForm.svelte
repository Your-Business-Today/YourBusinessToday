<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields, phoneLineInputPatterns, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
	import LineChoiceField from './LineChoiceField.svelte';

	let { lines }: { lines: PhoneLine[] } = $props();
</script>

<form method="POST" action="?/setTeamMailbox" class="flex flex-col gap-4">
	<LineChoiceField {lines} />
	<FormField label="Team" hint="A lower-case word, such as accounts.">
		<input name={phoneLineFields.team} required maxlength={phoneLineLimits.longestTeam} pattern={phoneLineInputPatterns.team} />
	</FormField>
	<FormField label="Its mailbox" hint="Left empty, the team's messages go to the line's own mailbox.">
		<input type="email" name={phoneLineFields.mailbox} maxlength={phoneLineLimits.longestMailbox} />
	</FormField>
	<div>
		<SubmitButton>Set the team's mailbox</SubmitButton>
	</div>
</form>
