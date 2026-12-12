<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { missingDetailsTitle, missingDetailWords, noMissingDetails } from './privacyNoticeWords';
	import type { MissingDetail } from '$lib/data/privacyNotice/missingDetail';

	let { missing, organisationId }: { missing: MissingDetail[]; organisationId: string } = $props();
</script>

<DashboardPanel title={missingDetailsTitle} count={missing.length} isPadded class={missing.length > 0 ? 'border-negative' : ''}>
	{#if missing.length === 0}
		<p class="text-sm text-ink-subtle">{noMissingDetails}</p>
	{:else}
		<ul class="flex list-disc flex-col gap-1 pl-5 text-sm text-ink">
			{#each missing as detail (detail.label)}
				<li>{missingDetailWords(detail)}</li>
			{/each}
		</ul>
		<p class="mt-2 text-sm"><a href={`/organisations/${organisationId}`} class="hover:underline">Open the organisation's details</a></p>
	{/if}
</DashboardPanel>
