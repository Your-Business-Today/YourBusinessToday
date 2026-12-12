<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { privacyRecordLimits, recordKindWordings, type PrivacyRecordKindEntry } from '$lib/data/privacyNotice/privacyRecordKinds';
	import { recordKindsTitle } from './privacyNoticeWords';

	let { recordKinds, refusal = '' }: { recordKinds: PrivacyRecordKindEntry[]; refusal?: string } = $props();
</script>

<DashboardPanel title={recordKindsTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/saveRecordKinds" class="flex flex-col gap-4">
		{#each recordKinds as entry (entry.recordKind)}
			<fieldset class="grid gap-3 md:grid-cols-[12rem_1fr_1fr] md:items-end">
				<label class="flex h-10 items-center gap-2 text-sm font-semibold text-ink">
					<input type="checkbox" name={`isKept:${entry.recordKind}`} checked={entry.isKept} />
					{recordKindWordings[entry.recordKind].label}
				</label>
				<FormField label="How long we keep them">
					<input name={`retention:${entry.recordKind}`} value={entry.retention} maxlength={privacyRecordLimits.longestRetention} />
				</FormField>
				<FormField label="Who we share them with">
					<input name={`sharedWith:${entry.recordKind}`} value={entry.sharedWith} maxlength={privacyRecordLimits.longestSharedWith} />
				</FormField>
			</fieldset>
		{/each}
		<div><Button type="submit" look="primary">Save</Button></div>
	</form>
</DashboardPanel>
