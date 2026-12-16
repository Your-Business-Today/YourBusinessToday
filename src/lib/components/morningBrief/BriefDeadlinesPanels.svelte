<script lang="ts">
	import DueSoonPanel from '$lib/components/deadlines/DueSoonPanel.svelte';
	import ExpiringSoonPanel from '$lib/components/deadlines/ExpiringSoonPanel.svelte';
	import type { BriefDeadlines } from '$lib/data/morningBrief/morningBrief';

	let { coming, organisationId }: { coming: BriefDeadlines; organisationId: string } = $props();
</script>

<DueSoonPanel deadlines={coming.deadlines} />
<ExpiringSoonPanel rows={coming.renewals} {organisationId} />
