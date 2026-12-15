<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import MailshotHistoryTable from './MailshotHistoryTable.svelte';
	import type { KeptMailshots } from '$lib/legacyArchives/jbb/sales/marketingRecords';

	let { mailshots }: { mailshots: KeptMailshots } = $props();

	const { draft, sent } = $derived(mailshots);
</script>

<DashboardPanel title="Mailshot">
	{#if draft !== null}
		<div class="space-y-2 px-6 py-4">
			<p class="text-sm font-semibold text-ink-subtle">Draft waiting for a director's approval, from {draft.contentCount} piece(s) of tagged content</p>
			<p class="text-sm font-medium text-ink">{draft.subject}</p>
			<p class="text-sm whitespace-pre-wrap text-ink">{draft.body}</p>
		</div>
	{/if}
	<MailshotHistoryTable mailshots={sent} />
</DashboardPanel>
