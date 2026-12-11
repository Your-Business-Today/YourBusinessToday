<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approverRoleLabels, approverRoles, recordKindLabels, type RecordApprover } from '$lib/data/books/approvers/recordApprovers';

	let { approver }: { approver: RecordApprover } = $props();

	const tracker = new FormTracker();
	const kindLabel = $derived(recordKindLabels[approver.kind]);
</script>

<form method="POST" action="?/setApprover" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name="recordKind" value={approver.kind} />
	<select name="approverRole" required aria-label="Who approves {kindLabel}" class="rounded border border-line bg-surface px-2 py-1 text-sm">
		{#each approverRoles as role (role)}
			<option value={role} selected={role === approver.role}>{approverRoleLabels[role]}</option>
		{/each}
	</select>
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
