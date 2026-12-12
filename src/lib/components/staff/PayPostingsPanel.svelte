<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { inTheBooksPanelTitle, notPostedYet, postButtonLabel, postingInWords } from './payBooksWords';
	import type { PayPosting } from '$lib/server/staff/payBooks/postedPay';

	let {
		postings,
		versionNumberOf,
		canPost,
		refusal = ''
	}: { postings: PayPosting[]; versionNumberOf: (posting: PayPosting) => number | undefined; canPost: boolean; refusal?: string } = $props();
</script>

<DashboardPanel title={inTheBooksPanelTitle} isPadded errorMessage={refusal}>
	<div class="flex flex-col gap-4">
		{#if postings.length === 0}
			<p class="text-sm">{notPostedYet}</p>
		{:else}
			<ul class="flex flex-col gap-1 text-sm">
				{#each postings as posting (posting.id)}
					<li>{postingInWords(posting, versionNumberOf(posting))}</li>
				{/each}
			</ul>
		{/if}
		{#if canPost}
			<form method="POST" action="?/postToBooks">
				<Button type="submit" look="primary">{postButtonLabel}</Button>
			</form>
		{/if}
	</div>
</DashboardPanel>
