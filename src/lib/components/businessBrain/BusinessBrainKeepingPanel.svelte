<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageCheckForm from './PageCheckForm.svelte';
	import PageRetireForm from './PageRetireForm.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { isPageRetired, type PageKeeping } from '$lib/data/businessBrainPageKeeping';
	import { keepingPanelWords as words } from './businessBrainKeepingWords';
	import type { BusinessBrainAddresses } from '$lib/data/businessBrainAddresses';
	import type { BusinessBrainIndexEntry } from '$lib/server/businessBrain/readBusinessBrainIndex';

	let {
		keeping,
		otherPages,
		addresses
	}: { keeping: PageKeeping; otherPages: BusinessBrainIndexEntry[]; addresses: BusinessBrainAddresses } = $props();

	const isRetired = $derived(isPageRetired(keeping));
</script>

<DashboardPanel title={words.title}>
	<div class="flex flex-col gap-4 px-6 py-4 text-sm">
		{#if isRetired}
			<p class="text-ink">{words.retiredOn} {formatBritishDate(keeping.retiredAt ?? '')}</p>
			<p class="text-ink-muted">{words.retiredMeans}</p>
			{#if keeping.foldedIntoPageId !== null}
				<a href={addresses.page(keeping.foldedIntoPageId)} class="text-brand underline">{words.foldedIntoLink}</a>
			{/if}
		{:else}
			<dl class="flex flex-col gap-2">
				<div>
					<dt class="text-xs text-ink-subtle">{words.ownerRole}</dt>
					<dd class="text-ink">{keeping.ownerRole ?? words.noOwnerRole}</dd>
				</div>
				<div>
					<dt class="text-xs text-ink-subtle">{words.lastChecked}</dt>
					<dd class="text-ink">{keeping.lastCheckedOn === null ? words.neverChecked : formatBritishDate(keeping.lastCheckedOn)}</dd>
				</div>
			</dl>
			<PageCheckForm ownerRole={keeping.ownerRole} />
			<PageRetireForm {otherPages} />
		{/if}
	</div>
</DashboardPanel>
