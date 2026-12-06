<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { companyNumberLength } from '$lib/data/prospectRules';
	import { describeLinkedReasons, type LinkedFirm } from '$lib/data/prospectLinks/linkedFirm';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineStage } from '$lib/data/pipeline/pipelineStages';

	let { companyNumber, stage, linked }: { companyNumber: string; stage: PipelineStage; linked: LinkedFirm[] } = $props();

	const linkTracker = new FormTracker();
	const unlinkTracker = new FormTracker();
	const hasLinked = $derived(linked.length > 0);
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold text-ink-subtle">Linked companies</h3>
	{#if hasLinked}
		<p class="text-sm text-ink-subtle">The same business: one email is written regarding them all.</p>
	{:else}
		<p class="text-sm text-ink-subtle">None. A firm sharing its email, email domain or a director is linked by itself.</p>
	{/if}
	<ul class="flex flex-col gap-2 text-sm">
		{#each linked as firm (firm.companyNumber)}
			<li class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-ink-muted">
				<span class="min-w-0">
					<a href={pipelineHref(stage, firm.companyNumber)} data-sveltekit-noscroll class="text-ink hover:text-negative">{firm.name}</a>
					<span class="text-ink-subtle">· {describeLinkedReasons(firm)}{firm.isSkipped ? ' · skipped' : ''}</span>
				</span>
				<form method="POST" action="?/unlinkFirms" use:enhance={unlinkTracker.submit()}>
					<input type="hidden" name="companyNumber" value={companyNumber} />
					<input type="hidden" name="otherCompanyNumber" value={firm.companyNumber} />
					<Button type="submit" look="ghost" isSaving={unlinkTracker.isSaving} isSaved={unlinkTracker.isSaved} savingLabel="Unlinking…">Unlink</Button>
				</form>
			</li>
		{/each}
	</ul>
	<form method="POST" action="?/linkFirms" use:enhance={linkTracker.submit()} class="flex flex-wrap items-end gap-3">
		<input type="hidden" name="companyNumber" value={companyNumber} />
		<FormField label="Link a picked firm by company number">
			<input type="text" name="otherCompanyNumber" maxlength={companyNumberLength} required />
		</FormField>
		<Button type="submit" look="ghost" isSaving={linkTracker.isSaving} isSaved={linkTracker.isSaved} savingLabel="Linking…">Link</Button>
	</form>
</div>
