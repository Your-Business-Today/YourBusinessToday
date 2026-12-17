<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import type { HeldPortal } from '$lib/data/trustAndSecurity/portalProviders';
	import { portalProvidersFields, portalProvidersLimits } from '$lib/data/trustAndSecurity/portalProvidersRules';

	let { portals }: { portals: HeldPortal[] } = $props();
</script>

<form method="POST" action="?/recordPortal" class="flex flex-col gap-4">
	<FormField label="Portal">
		<select name={portalProvidersFields.projectId} required>
			{#each portals as portal (portal.projectId)}
				<option value={portal.projectId}>{portal.portalName}</option>
			{/each}
		</select>
	</FormField>
	<FormField
		label="Its providers"
		hint="Read from what the portal's own connector says it connects to: each provider, what it sees and where. Recording again replaces them."
	>
		<textarea
			name={portalProvidersFields.statement}
			required
			maxlength={portalProvidersLimits.longestStatement}
			rows="4"
		></textarea>
	</FormField>
	<FormField label="Evidence" hint="Where the portal shows its connections, as an https:// address, if it has one.">
		<input
			type="url"
			name={portalProvidersFields.evidenceAddress}
			maxlength={portalProvidersLimits.longestEvidenceAddress}
			pattern="https://.+"
		/>
	</FormField>
	<FormField label="Last checked on">
		<input type="date" name={portalProvidersFields.lastCheckedOn} required />
	</FormField>
	<FormField label="Lapses on" hint="Left out when it does not lapse. The page drops it the day after.">
		<input type="date" name={portalProvidersFields.lapsesOn} />
	</FormField>
	<div>
		<SubmitButton>Record the providers</SubmitButton>
	</div>
</form>
