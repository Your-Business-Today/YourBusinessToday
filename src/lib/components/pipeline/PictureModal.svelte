<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import TakeOutPictureForm from './TakeOutPictureForm.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { approachPictureLimits, pictureTypes, widestDrawn, type ApproachPicture } from '$lib/data/approaches/approachPicture';
	import { companyDetails } from '$lib/data/companyDetails';

	let { companyNumber, picture }: { companyNumber: string; picture: ApproachPicture | null } = $props();

	let isOpen = $state(false);
	const tracker = new FormTracker({ doneNotice: 'Picture changed' });
	const largestKilobytes = approachPictureLimits.largestBytes / 1024;
	const pictureHint = `A PNG, JPEG or GIF of at most ${largestKilobytes} KB, about ${widestDrawn} pixels wide. No client named and no real figures.`;
	const pageOfOurs = `${companyDetails.websiteUrl}/`;

	$effect(() => {
		if (!isOpen) tracker.reset();
	});

	function close() {
		isOpen = false;
	}
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Picture</Button>

<Modal title="The picture in the email" bind:isOpen maxWidthClass="max-w-md">
	<form method="POST" action="?/placePicture" enctype="multipart/form-data" use:enhance={tracker.submit(close)} class="flex flex-col gap-4">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<input type="hidden" name="keptFile" value={picture?.file ?? ''} />
		<FormField label={picture === null ? 'Picture' : 'Another picture'} hint={pictureHint}>
			<input type="file" name="picture" accept={pictureTypes.join(',')} required={picture === null} />
		</FormField>
		<FormField label="What it shows" hint="Read where pictures are blocked, and the words of the link beneath it.">
			<input type="text" name="words" value={picture?.words ?? ''} required maxlength={approachPictureLimits.longestWords} />
		</FormField>
		<FormField label="Page it opens" hint={`A page on ${companyDetails.websiteHost}.`}>
			<input type="url" name="link" value={picture?.link ?? pageOfOurs} required maxlength={approachPictureLimits.longestLink} pattern={`${pageOfOurs}.*`} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex flex-wrap justify-end gap-3">
			<Button look="secondary" onclick={close}>Cancel</Button>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		</div>
	</form>
	{#if picture !== null}
		<TakeOutPictureForm {companyNumber} onTakenOut={close} />
	{/if}
</Modal>
