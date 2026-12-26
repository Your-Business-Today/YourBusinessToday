<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import SalesSearchBox from '$lib/components/salesSearch/SalesSearchBox.svelte';
	import HeldRepliesModal from './HeldRepliesModal.svelte';
	import TestResultsModal from './TestResultsModal.svelte';
	import { pipelineSummary, type PipelineCounts } from '$lib/data/pipeline/pipelineCounts';
	import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';
	import type { TestResult } from '$lib/data/approaches/testResults';
	import type { HeldReply } from '$lib/data/receivedReplies/heldReply';

	let {
		counts,
		pickMoreRun,
		testResults,
		heldReplies
	}: { counts: PipelineCounts; pickMoreRun: BackgroundRun | null; testResults: TestResult[]; heldReplies: HeldReply[] } = $props();
</script>

<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
	<PageTitle size="compact">Pipeline</PageTitle>
	<p class="min-w-0 flex-auto text-sm text-ink-muted">{pipelineSummary(counts)}</p>
	<div class="w-full sm:w-96"><SalesSearchBox /></div>
	<HeldRepliesModal replies={heldReplies} />
	<TestResultsModal results={testResults} />
	<PickMoreProspectsForm run={pickMoreRun} />
</div>
