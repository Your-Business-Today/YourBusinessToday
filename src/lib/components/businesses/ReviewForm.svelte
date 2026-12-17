<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { reviewLimits, type BusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReview';
	import { businessesWords } from './businessesWords';

	let { ownReview }: { ownReview: BusinessProfileReview | null } = $props();

	const tracker = new FormTracker();
	const starChoices = Array.from({ length: reviewLimits.mostStars }, (_, index) => reviewLimits.mostStars - index);
	const press = $derived(ownReview === null ? businessesWords.saveReview : businessesWords.changeReview);
</script>

<DashboardPanel title={businessesWords.reviewTitle} isPadded>
	<form method="POST" action="?/review" use:enhance={tracker.submit()} class="flex flex-col gap-4">
		<FormField label="Stars">
			<select name="rating" required value={String(ownReview?.rating ?? reviewLimits.mostStars)}>
				{#each starChoices as stars (stars)}
					<option value={String(stars)}>{stars} of 5</option>
				{/each}
			</select>
		</FormField>
		<FormField label="What was the work like?">
			<textarea name="words" rows="4" required maxlength={reviewLimits.longestWords}>{ownReview?.words ?? ''}</textarea>
		</FormField>
		<div class="flex flex-col items-start gap-1">
			<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{press}</Button>
			<FormErrorNote message={tracker.errorMessage} />
		</div>
	</form>
</DashboardPanel>
