<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { contractPackSigningLimits as limits } from '$lib/data/contractPackSigningRules';

	type SignerFieldNames = { signerName: string; signerPosition: string; signedOn: string };
	let { fields, today }: { fields: SignerFieldNames; today: string } = $props();
</script>

<FormField label="Your name">
	<input type="text" name={fields.signerName} required maxlength={limits.longestSignerName} />
</FormField>
<FormField label="Your position">
	<input type="text" name={fields.signerPosition} required maxlength={limits.longestSignerPosition} />
</FormField>
<FormField label="Date">
	<input type="date" name={fields.signedOn} required value={today} />
</FormField>
