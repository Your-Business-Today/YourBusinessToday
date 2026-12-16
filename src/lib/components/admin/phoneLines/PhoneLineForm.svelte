<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { phoneLineFields, phoneLineInputPatterns, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';

	let { companies }: { companies: { id: string; name: string }[] } = $props();
</script>

<form method="POST" action="?/saveLine" class="flex flex-col gap-4">
	<FormField label="Line code" hint="Setting up a line code already held changes that line.">
		<input name={phoneLineFields.lineCode} required maxlength={phoneLineLimits.longestLineCode} pattern={phoneLineInputPatterns.lineCode} />
	</FormField>
	<FormField label="Number" hint="In international form, such as +447700900123.">
		<input type="tel" name={phoneLineFields.number} required pattern={phoneLineInputPatterns.internationalNumber} />
	</FormField>
	<FormField label="Name">
		<input name={phoneLineFields.name} required maxlength={phoneLineLimits.longestName} />
	</FormField>
	<FormField label="Company">
		<select name={phoneLineFields.organisationId} required class="w-full min-w-0">
			{#each companies as company (company.id)}
				<option value={company.id}>{company.name}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Mailbox its calls go to">
		<input type="email" name={phoneLineFields.mailbox} required maxlength={phoneLineLimits.longestMailbox} />
	</FormField>
	<FormField label="Greeting" hint="What the line says when it answers.">
		<textarea name={phoneLineFields.greeting} required maxlength={phoneLineLimits.longestGreeting} rows="3"></textarea>
	</FormField>
	<div>
		<SubmitButton>Set up the line</SubmitButton>
	</div>
</form>
