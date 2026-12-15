<script lang="ts">
	import BrainCheckKeepForm from './BrainCheckKeepForm.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { brainCheckKindNames, type BrainCheckCandidate } from '$lib/data/brainCheck';
	import { checkTabWords as words, openCandidatesSentence } from './brainCheckWords';
	import { panelEmptyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { BusinessBrainAddresses } from '$lib/data/businessBrainAddresses';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { candidates, addresses }: { candidates: BrainCheckCandidate[]; addresses: BusinessBrainAddresses } = $props();

	const columns: RecordsColumn<BrainCheckCandidate>[] = [
		{ key: 'kind', label: 'Candidate', sortValue: (candidate) => brainCheckKindNames[candidate.kind] },
		{ key: 'pages', label: 'Pages' },
		{ key: 'keep', label: 'Settle' }
	];

	function keyOf({ kind, pages }: BrainCheckCandidate): string {
		return [kind, ...pages.map((page) => page.pageId)].join(':');
	}
</script>

{#if candidates.length > 0}
	<p class={panelEmptyClasses}>{openCandidatesSentence(candidates.length)} {words.settling}</p>
{/if}
<RecordsTable label="Brain check candidates" {columns} rows={candidates} {keyOf} isCardsOnPhone emptyMessage={words.nothingOpen}>
	{#snippet cells(candidate)}
		<RecordsCell>
			<span class="block font-medium">{brainCheckKindNames[candidate.kind]}</span>
			<span class="block text-xs text-ink-subtle">{candidate.finding}</span>
		</RecordsCell>
		<RecordsCell label="Pages">
			{#each candidate.pages as checkedPage (checkedPage.pageId)}
				<a class="block underline" href={addresses.page(checkedPage.pageId)}>{checkedPage.title}</a>
			{/each}
		</RecordsCell>
		<RecordsCell label="Settle">
			<BrainCheckKeepForm {candidate} brainAddress={addresses.home} />
		</RecordsCell>
	{/snippet}
</RecordsTable>
