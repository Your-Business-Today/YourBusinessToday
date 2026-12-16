<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { everyTrustFactKey, trustFactNames } from '$lib/data/trustAndSecurity/trustFactKeys';
	import { trustFactFields, trustFactLimits } from '$lib/data/trustAndSecurity/trustFactRules';
</script>

<form method="POST" action="?/record" class="flex flex-col gap-4">
	<FormField label="Fact" hint="The page shows each one beside the day it was last checked.">
		<select name={trustFactFields.key} required>
			{#each everyTrustFactKey as key (key)}
				<option value={key}>{trustFactNames[key]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="What the page says" hint="Recording a fact again replaces the one held.">
		<textarea name={trustFactFields.statement} required maxlength={trustFactLimits.longestStatement} rows="3"></textarea>
	</FormField>
	<FormField label="Evidence" hint="The register entry or record that proves it, as an https:// address.">
		<input
			type="url"
			name={trustFactFields.evidenceAddress}
			maxlength={trustFactLimits.longestEvidenceAddress}
			pattern="https://.+"
		/>
	</FormField>
	<FormField label="Last checked on">
		<input type="date" name={trustFactFields.lastCheckedOn} required />
	</FormField>
	<FormField label="Lapses on" hint="Left out when it does not lapse. The page drops it the day after.">
		<input type="date" name={trustFactFields.lapsesOn} />
	</FormField>
	<div>
		<SubmitButton>Record the fact</SubmitButton>
	</div>
</form>
