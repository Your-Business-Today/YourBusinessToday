<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { firstTermsFields, firstTermsLimits } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';

	let { given }: { given: Record<string, string> } = $props();
</script>

<form method="POST" action="?/accept" class="flex flex-col gap-4 border-t border-hairline pt-6">
	<p class="text-chalk/70">To accept these terms for your business, give your own name and your role in it.</p>
	<FormField label="Your name">
		<input
			name={firstTermsFields.name}
			value={given[firstTermsFields.name] ?? ''}
			maxlength={firstTermsLimits.longestName}
			autocomplete="name"
			required
		/>
	</FormField>
	<FormField label="Your role">
		<input
			name={firstTermsFields.role}
			value={given[firstTermsFields.role] ?? ''}
			maxlength={firstTermsLimits.longestRole}
			autocomplete="organization-title"
			required
		/>
	</FormField>
	<Button type="submit" look="primary" size="large">I accept these terms</Button>
</form>
