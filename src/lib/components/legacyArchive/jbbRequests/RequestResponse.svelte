<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { request }: { request: ArchivedRequest } = $props();

	const { fields } = $derived(request);
	const responseText = $derived((fields.ResponseText ?? '').trim());
</script>

{#if responseText !== ''}
	<DashboardPanel title="Response">
		<div class="flex flex-col gap-1 px-6 py-4">
			<p class="text-sm whitespace-pre-line text-ink">{responseText}</p>
			<p class="text-sm text-ink-subtle">{keptTextOf(fields.RespondedByEmail)} · {keptDateOf(fields.RespondedAt ?? '')}</p>
		</div>
	</DashboardPanel>
{/if}
