<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import SalesSearchBox from '$lib/components/salesSearch/SalesSearchBox.svelte';
	import TestResultsModal from './TestResultsModal.svelte';
	import { pipelineSummary, type PipelineCounts } from '$lib/data/pipeline/pipelineCounts';
	import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';
	import type { TestResult } from '$lib/data/approaches/testResults';

	let { counts, pickMoreRun, testResults }: { counts: PipelineCounts; pickMoreRun: BackgroundRun | null; testResults: TestResult[] } = $props();
</script>

<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
	<PageTitle size="compact">Pipeline</PageTitle>
	<p class="min-w-0 flex-1 text-sm text-ink-muted">{pipelineSummary(counts)}</p>
	<div class="w-full sm:w-96"><SalesSearchBox /></div>
	<TestResultsModal results={testResults} />
	<PickMoreProspectsForm run={pickMoreRun} />
</div>
