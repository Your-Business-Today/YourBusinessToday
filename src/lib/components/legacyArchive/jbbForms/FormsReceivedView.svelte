<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormSubmissionsTable from './FormSubmissionsTable.svelte';
	import FormsSectionTabs from './FormsSectionTabs.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { folderNameOf, type ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';
	import { formChipTabsOf, receivedHrefOf, submissionsShownFor, type FormChip } from '$lib/legacyArchives/jbb/forms/formChips';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import type { ArchivedFormSubmission } from '$lib/legacyArchives/jbb/forms/formSubmissions';

	type Props = { submissions: ArchivedFormSubmission[]; folders: ArchivedFormFolder[]; chip: FormChip; folderId: string };

	let { submissions, folders, chip, folderId }: Props = $props();

	const shown = $derived(submissionsShownFor(submissions, chip, folderId));
</script>

<FormsSectionTabs section="received" />
{#if folderId !== ''}
	<p class="flex items-center gap-3 text-sm text-ink-subtle">
		Filed under {folderNameOf(folders, folderId)}
		<a href={receivedHrefOf(chip, '')} class={quietButtonClasses}>Every folder</a>
	</p>
{/if}
<DashboardPanel>
	<div class="px-6 pt-2">
		<TabStrip tabs={formChipTabsOf(submissions, folderId)} selectedKey={chip} />
	</div>
	<FormSubmissionsTable submissions={shown} {folders} />
</DashboardPanel>
