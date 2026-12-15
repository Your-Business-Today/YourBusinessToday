<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormFoldersTable from './FormFoldersTable.svelte';
	import FormsSectionTabs from './FormsSectionTabs.svelte';
	import type { ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';

	let { folders }: { folders: ArchivedFormFolder[] } = $props();
</script>

<FormsSectionTabs section="folders" />
<DashboardPanel>
	<FormFoldersTable {folders} />
</DashboardPanel>
