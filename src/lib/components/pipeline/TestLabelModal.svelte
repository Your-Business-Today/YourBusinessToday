<script lang="ts">
	import { enhance } from '$app/forms';
	import Badge from '$lib/components/site/Badge.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approachTestLimits, describeTestLabel, isLabelled, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';

	let { companyNumber, testLabel }: { companyNumber: string; testLabel: ApproachTestLabel } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Test round saved' });
	const versionHint = 'The wording this round tries, such as C1 against C2. Leave both blank to clear them.';

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

{#if isLabelled(testLabel)}
	<Badge label={describeTestLabel(testLabel)} onOpen={() => (isOpen = true)} />
{/if}
<Button look="ghost" onclick={() => (isOpen = true)}>Test round</Button>

<Modal title="The test round" bind:isOpen maxWidthClass="max-w-md">
	<form method="POST" action="?/labelTest" use:enhance={tracker.submit(close)} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Round">
			<input type="number" name="round" value={testLabel.round ?? ''} min={approachTestLimits.firstRound} max={approachTestLimits.lastRound} step="1" />
		</FormField>
		<FormField label="Version" hint={versionHint}>
			<input type="text" name="version" value={testLabel.version ?? ''} maxlength={approachTestLimits.longestVersion} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		</div>
	</form>
</Modal>
