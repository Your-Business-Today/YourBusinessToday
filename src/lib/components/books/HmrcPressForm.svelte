<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { untrack, type Snippet } from 'svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { readHmrcBrowserFacts } from '$lib/client/hmrcBrowserFacts';
	import { BrowserFactFieldNames, type BrowserFacts } from '$lib/data/books/hmrc/browserFacts';

	type Press = { action: string; label: string; savingLabel: string; doneNotice: string; children: Snippet };
	let { action, label, savingLabel, doneNotice, children }: Press = $props();

	const pressing = new FormTracker({ doneNotice: untrack(() => doneNotice) });
	const factNames = Object.keys(BrowserFactFieldNames) as (keyof BrowserFacts)[];

	function addBrowserFacts({ formData }: { formData: FormData }) {
		const facts = readHmrcBrowserFacts();
		factNames.forEach((name) => formData.set(BrowserFactFieldNames[name], String(facts[name])));
	}

	const submitting = pressing.submit();
	const submitWithBrowserFacts: SubmitFunction = (submission) => {
		addBrowserFacts(submission);
		return submitting(submission);
	};
</script>

<form method="POST" {action} use:enhance={submitWithBrowserFacts} class="flex flex-col gap-3 p-6">
	{@render children()}
	<div>
		<Button type="submit" isSaving={pressing.isSaving} isSaved={pressing.isSaved} {savingLabel}>{label}</Button>
	</div>
	<FormErrorNote message={pressing.errorMessage} />
</form>
