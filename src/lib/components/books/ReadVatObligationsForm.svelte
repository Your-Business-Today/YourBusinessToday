<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { readHmrcBrowserFacts } from '$lib/client/hmrcBrowserFacts';
	import { BrowserFactFieldNames, type BrowserFacts } from '$lib/data/books/hmrc/browserFacts';

	const reading = new FormTracker({ doneNotice: 'VAT obligations read from HMRC' });
	const factNames = Object.keys(BrowserFactFieldNames) as (keyof BrowserFacts)[];

	function addBrowserFacts({ formData }: { formData: FormData }) {
		const facts = readHmrcBrowserFacts();
		factNames.forEach((name) => formData.set(BrowserFactFieldNames[name], String(facts[name])));
	}

	const submitting = reading.submit();
	const submitWithBrowserFacts: SubmitFunction = (submission) => {
		addBrowserFacts(submission);
		return submitting(submission);
	};
</script>

<form method="POST" action="?/readObligations" use:enhance={submitWithBrowserFacts} class="flex flex-col gap-3 p-6">
	<p class="text-sm text-ink-subtle">
		Reads the periods HMRC expects a return for over the last year. HMRC's fraud prevention rules have YBT send facts about this browser with it: its
		screen and window size, time zone, user agent and an id kept in it for HMRC.
	</p>
	<div>
		<Button type="submit" isSaving={reading.isSaving} isSaved={reading.isSaved} savingLabel="Reading…">Read from HMRC</Button>
	</div>
	<FormErrorNote message={reading.errorMessage} />
</form>
