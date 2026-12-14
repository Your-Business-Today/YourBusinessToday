<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { PeriodFieldNames } from '$lib/data/books/page/booksPeriodQuery';
	import type { VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';

	let { period }: { period: VatPeriod } = $props();

	const marking = new FormTracker({ doneNotice: 'VAT return marked filed' });
</script>

<form method="POST" action="?/markFiled" use:enhance={marking.submit()} class="flex flex-col gap-3 p-6">
	<p class="text-sm text-ink-subtle">
		Once you have filed this return with HMRC, mark it filed here. Its boxes are kept as they stand and nothing dated in the period can be posted,
		changed or deleted again. This cannot be undone.
	</p>
	<input type="hidden" name={PeriodFieldNames.start} value={period.start} />
	<input type="hidden" name={PeriodFieldNames.end} value={period.end} />
	<div>
		<Button type="submit" isSaving={marking.isSaving} isSaved={marking.isSaved} savingLabel="Marking…">Mark filed</Button>
	</div>
	<FormErrorNote message={marking.errorMessage} />
</form>
