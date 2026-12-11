<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { markDoneLabel } from './companyDeadlinesWords';
	import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';

	let { deadline }: { deadline: CompanyDeadline } = $props();
</script>

<form method="POST" action="?/markDone">
	<input type="hidden" name="deadlineKey" value={deadline.key} />
	<input type="hidden" name="dueOn" value={deadline.dueOn} />
	<Button type="submit" savingLabel="Marking…">{markDoneLabel}</Button>
</form>
