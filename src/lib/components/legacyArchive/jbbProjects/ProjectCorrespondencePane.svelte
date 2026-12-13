<script lang="ts">
	import ArchivedContactsTable from './ArchivedContactsTable.svelte';
	import { correspondentSentenceOf } from '$lib/legacyArchives/jbb/projects/correspondenceWords';
	import type { ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';

	let { project, contacts }: { project: ArchivedProject; contacts: Record<string, string>[] } = $props();
</script>

<p class="border-b border-line px-6 py-3 text-sm text-ink">
	{correspondentSentenceOf(project)}
</p>
<ArchivedContactsTable {contacts} />
