<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DocumentProse from '$lib/components/admin/documents/DocumentProse.svelte';
	import { keepVersionLabel, privacyNoticeTitle } from './privacyNoticeWords';
	import type { KeptDocument } from '$lib/projectDocuments/projectDocument';

	let { noticeHtml, document, organisationId }: { noticeHtml: string; document: KeptDocument | null; organisationId: string } = $props();
</script>

<DashboardPanel title={privacyNoticeTitle} isPadded>
	{#snippet actions()}
		{#if document !== null}
			<Button href={`/organisations/${organisationId}/documents/${document.id}`}>Versions kept</Button>
		{/if}
		<form method="POST" action="?/keepVersion"><Button type="submit" look="primary">{keepVersionLabel(document)}</Button></form>
	{/snippet}
	<DocumentProse documentHtml={noticeHtml} />
</DashboardPanel>
