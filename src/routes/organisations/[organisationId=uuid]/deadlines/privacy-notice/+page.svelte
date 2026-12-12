<script lang="ts">
	import DeadlinesTabs from '$lib/components/deadlines/DeadlinesTabs.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import MissingDetailsPanel from '$lib/components/deadlines/MissingDetailsPanel.svelte';
	import PrivacyNoticePreview from '$lib/components/deadlines/PrivacyNoticePreview.svelte';
	import PrivacyRecordKindsForm from '$lib/components/deadlines/PrivacyRecordKindsForm.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { deadlinesTabKeys } from '$lib/components/deadlines/deadlinesTabs';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { privacyNoticeIntroduction, privacyNoticeTitle } from '$lib/components/deadlines/privacyNoticeWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, reading, noticeHtml } = $derived(data);
	const { filled, recordKinds, document } = $derived(reading);
	const refusal = $derived(form?.refusal ?? '');
</script>

<svelte:head>
	<title>{privacyNoticeTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={privacyNoticeTitle}>
	{#snippet tabs()}
		<DeadlinesTabs organisationId={organisation.id} selectedKey={deadlinesTabKeys.privacyNotice} />
	{/snippet}
	<p class="text-sm text-ink-subtle">{privacyNoticeIntroduction(organisation.name)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<MissingDetailsPanel missing={filled.missing} organisationId={organisation.id} />
	<PrivacyRecordKindsForm {recordKinds} {refusal} />
	<PrivacyNoticePreview {noticeHtml} {document} organisationId={organisation.id} />
</div>
