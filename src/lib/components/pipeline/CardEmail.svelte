<script lang="ts">
	import ChangeAddressModal from './ChangeAddressModal.svelte';
	import EmailFindingKey from './EmailFindingKey.svelte';
	import EmailPicture from './EmailPicture.svelte';
	import PictureModal from './PictureModal.svelte';
	import RewriteCloseModal from './RewriteCloseModal.svelte';
	import SendTestModal from './SendTestModal.svelte';
	import TestLabelModal from './TestLabelModal.svelte';
	import AddAnythingBox from '$lib/components/addAnything/AddAnythingBox.svelte';
	import { describeRegarding } from '$lib/data/prospectLinks/linkedFirm';
	import { firmContextActions } from '$lib/data/prospectContext/firmContextActions';
	import { findingKeyOf, findingNumberOf } from '$lib/data/pipeline/findingNumbers';
	import { isWaitingToGo } from '$lib/data/approaches/approachRules';
	import { closeIn } from '$lib/data/approaches/approachClose';
	import { paragraphsBeforePicture } from '$lib/data/approaches/picturePlace';
	import { paragraphsWithFindings } from '$lib/data/approaches/paragraphFindings';
	import { approachFooterOf, stopLinkPlaceholder } from '$lib/data/approaches/approachFooter';
	import type { ProspectApproach } from '$lib/data/approaches/approach';
	import type { ApproachPicture } from '$lib/data/approaches/approachPicture';
	import type { ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';

	let {
		approach,
		companyNumber,
		firmName,
		regarding,
		picture,
		testLabel
	}: { approach: ProspectApproach | null; companyNumber: string; firmName: string; regarding: string[]; picture: ApproachPicture | null; testLabel: ApproachTestLabel } = $props();

	const paragraphs = $derived(approach === null ? [] : paragraphsWithFindings(approach.body, approach.paragraphFindings));
	const lines = $derived(paragraphs.map(({ paragraph, finding }) => ({ paragraph, number: findingNumberOf(finding) })));
	const lastBeforePicture = $derived(approach === null ? 0 : paragraphsBeforePicture(approach.body) - 1);
	const findingKey = $derived(findingKeyOf(paragraphs.map(({ finding }) => finding)));
	const rewritableClose = $derived(approach === null || !isWaitingToGo(approach.state) ? null : closeIn(approach.body));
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
				{#if isWaitingToGo(approach.state)}
					<PictureModal {companyNumber} {picture} />
				{/if}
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
			{#if picture !== null && index === lastBeforePicture}
				<EmailPicture {picture} />
			{/if}
		{/each}
		{#if rewritableClose !== null}
			<div><RewriteCloseModal approachId={approach.id} closeNow={rewritableClose} /></div>
		{/if}
		<p class="border-t border-line pt-3 text-xs whitespace-pre-line text-ink-subtle">{footer}</p>
	{/if}
</div>
