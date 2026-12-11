<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import CompanyDeadlinesTable from './CompanyDeadlinesTable.svelte';
	import { deadlinesPanelTitle, readAgainLabel, readAtWords, readingLabel } from './companyDeadlinesWords';
	import type { CompanyDeadlinesView } from '$lib/data/companyDeadlines/companyDeadlinesView';

	let { view, refusal = '' }: { view: CompanyDeadlinesView; refusal?: string } = $props();

	const { deadlines, readAt, notice } = $derived(view);
</script>

<DashboardPanel title={deadlinesPanelTitle} count={deadlines.length} errorMessage={refusal === '' ? notice : refusal}>
	{#snippet actions()}
		<form method="POST" action="?/readAgain">
			<Button type="submit" savingLabel={readingLabel}>{readAgainLabel}</Button>
		</form>
	{/snippet}
	<CompanyDeadlinesTable {deadlines} />
	<p class="border-t border-line px-6 py-3 text-xs text-ink-subtle">{readAtWords(readAt)}</p>
</DashboardPanel>
