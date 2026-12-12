<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import RegisterChoiceSelect from './RegisterChoiceSelect.svelte';
	import { renewalEntryLimits, renewalHolderLabels, renewalHolders, renewalKindLabels, renewalKinds } from '$lib/data/renewalsRegister/renewalEntryRules';
	import { emptyEntryValues, type RenewalEntryValues } from './renewalEntryValues';
	import type { RegisterChoice } from '$lib/data/renewalsRegister/renewalEntry';

	let {
		title,
		action,
		people,
		documents,
		values = emptyEntryValues,
		refusal = ''
	}: { title: string; action: string; people: RegisterChoice[]; documents: RegisterChoice[]; values?: RenewalEntryValues; refusal?: string } = $props();
</script>

<DashboardPanel {title} isPadded errorMessage={refusal}>
	<form method="POST" {action} class="grid gap-4 md:grid-cols-2">
		<FormField label="What it is">
			<select name="kind" value={values.kind} required>
				{#each renewalKinds as kind (kind)}
					<option value={kind}>{renewalKindLabels[kind]}</option>
				{/each}
			</select>
		</FormField>
		<FormField label="Policy, scheme, registration or product">
			<input name="title" value={values.title} maxlength={renewalEntryLimits.longestTitle} required />
		</FormField>
		<FormField label="Whose it is">
			<select name="holder" value={values.holder} required>
				{#each renewalHolders as holder (holder)}
					<option value={holder}>{renewalHolderLabels[holder]}</option>
				{/each}
			</select>
		</FormField>
		<FormField label="Supplier" hint="Only when it is a supplier's">
			<input name="supplierName" value={values.supplierName} maxlength={renewalEntryLimits.longestSupplierName} />
		</FormField>
		<FormField label="Expires on">
			<input type="date" name="expiresOn" value={values.expiresOn} required />
		</FormField>
		<RegisterChoiceSelect label="Owner" name="owner" choices={people} value={values.owner} isRequired />
		<RegisterChoiceSelect label="Document" name="documentId" choices={documents} value={values.documentId} />
		<div class="flex items-end">
			<Button type="submit" look="primary">Save</Button>
		</div>
	</form>
</DashboardPanel>
