<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { statusToneOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { request }: { request: ArchivedRequest } = $props();
</script>

<Badge label={request.statusName} tone={statusToneOf(request)} />
