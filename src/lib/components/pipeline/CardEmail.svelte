<script lang="ts">
	import ChangeAddressModal from './ChangeAddressModal.svelte';
	import EmailFindingKey from './EmailFindingKey.svelte';
	import SendTestModal from './SendTestModal.svelte';
	import TestLabelModal from './TestLabelModal.svelte';
	import AddAnythingBox from '$lib/components/addAnything/AddAnythingBox.svelte';
	import { describeRegarding } from '$lib/data/prospectLinks/linkedFirm';
	import { firmContextActions } from '$lib/data/prospectContext/firmContextActions';
	import { findingKeyOf, findingNumberOf } from '$lib/data/pipeline/findingNumbers';
	import { paragraphsWithFindings } from '$lib/data/approaches/paragraphFindings';
	import { approachFooterOf, stopLinkPlaceholder } from '$lib/data/approaches/approachFooter';
	import type { ProspectApproach } from '$lib/data/approaches/approach';
	import type { ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';

	let {
		approach,
		companyNumber,
		firmName,
		regarding,
		testLabel
	}: { approach: ProspectApproach | null; companyNumber: string; firmName: string; regarding: string[]; testLabel: ApproachTestLabel } = $props();

	const paragraphs = $derived(approach === null ? [] : paragraphsWithFindings(approach.body, approach.paragraphFindings));
	const lines = $derived(paragraphs.map(({ paragraph, finding }) => ({ paragraph, number: findingNumberOf(finding) })));
	const findingKey = $derived(findingKeyOf(paragraphs.map(({ finding }) => finding)));
	const footer = $derived(approach === null ? '' : approachFooterOf(firmName, stopLinkPlaceholder));
</script>

<div class="flex min-w-0 flex-col gap-4 p-6">
	{#if approach === null}
		<h3 class="font-display text-xs font-semibold text-ink-subtle">The email</h3>
		<p class="text-sm text-ink-subtle">Not written yet. It is written from the findings once all five are kept.</p>
		<AddAnythingBox actions={firmContextActions(companyNumber)} />
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-2">
			<h3 class="font-display text-xs font-semibold text-ink-subtle">The email, to {approach.toEmail}{describeRegarding(regarding)}</h3>
			<div class="flex flex-wrap items-center gap-2">
				<TestLabelModal {companyNumber} {testLabel} />
				<SendTestModal {companyNumber} />
				<ChangeAddressModal {companyNumber} toEmail={approach.toEmail} />
			</div>
		</div>
		<EmailFindingKey entries={findingKey} />
		<p class="font-display text-sm font-semibold text-ink">{approach.subject}</p>
		{#each lines as { paragraph, number }, index (index)}
			<p class="text-sm whitespace-pre-line text-ink-muted">
				{paragraph}{#if number !== null}<sup class="ml-0.5 font-display text-xs font-semibold text-positive" title="Finding {number}, not sent">{number}</sup>{/if}
			</p>
		{/each}
		<p class="border-t border-line pt-3 text-xs whitespace-pre-line text-ink-subtle">{footer}</p>
	{/if}
</div>
