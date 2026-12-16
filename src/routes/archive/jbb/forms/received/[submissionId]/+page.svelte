<script lang="ts">
	import FormSubmissionView from '$lib/components/legacyArchive/jbbForms/FormSubmissionView.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { submission, folders, files } = $derived(data);
</script>

<svelte:head>
	<title>{submission.formTitle} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={archiveHref('/forms')} class="text-sm text-ink-subtle hover:text-negative">← Forms received</a>
	<PageTitle size="compact">{submission.formTitle}</PageTitle>
	<FormSubmissionView {submission} {folders} {files} />
</div>
