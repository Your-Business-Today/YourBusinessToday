<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormAnswerList from './FormAnswerList.svelte';
	import FormFileList from './FormFileList.svelte';
	import { answerLinesOf, otherFilesOf } from '$lib/legacyArchives/jbb/forms/formAnswers';
	import { formSubmissionFactsOf, formSubmissionNoteOf } from '$lib/legacyArchives/jbb/forms/formSubmissionFacts';
	import type { ArchivedFormFile } from '$lib/legacyArchives/jbb/forms/formFiles';
	import type { ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';
	import type { ArchivedFormSubmission } from '$lib/legacyArchives/jbb/forms/formSubmissions';

	type Props = { submission: ArchivedFormSubmission; folders: ArchivedFormFolder[]; files: ArchivedFormFile[] };

	let { submission, folders, files }: Props = $props();

	const note = $derived(formSubmissionNoteOf(submission));
	const lines = $derived(answerLinesOf(submission.formSlug, submission.answersJson, files));
	const otherFiles = $derived(otherFilesOf(submission.formSlug, files));
</script>

<DashboardPanel>
	<ArchivedLabelledList items={formSubmissionFactsOf(submission, folders)} />
</DashboardPanel>
{#if note !== ''}
	<p class="text-sm text-ink-subtle">{note}</p>
{/if}
{#if lines.length > 0}
	<DashboardPanel>
		<div class="px-6 py-2"><FormAnswerList {lines} /></div>
	</DashboardPanel>
{/if}
{#if otherFiles.length > 0}
	<DashboardPanel>
		<div class="px-6 py-4"><FormFileList files={otherFiles} /></div>
	</DashboardPanel>
{/if}
