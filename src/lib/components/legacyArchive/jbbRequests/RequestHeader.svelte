<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RequestStatusPill from './RequestStatusPill.svelte';
	import { registerHrefOf, RequestRegisters } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import { RequestKinds } from '$lib/legacyArchives/jbb/requests/requestWords';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { request }: { request: ArchivedRequest } = $props();

	const register = $derived(request.kind === RequestKinds.general ? RequestRegisters.general : RequestRegisters.rfis);
	const isNumberedApart = $derived(request.displayNumber !== '' && request.displayNumber !== request.reference);
</script>

<a href={registerHrefOf(request.projectId, register)} class="text-sm text-ink-subtle hover:text-ink">← Request register</a>
<div class="flex flex-wrap items-center gap-2">
	<span class="font-mono text-sm text-ink">{request.reference}</span>
	{#if isNumberedApart}
		<span class="font-mono text-sm text-ink-subtle">{request.displayNumber}</span>
	{/if}
	<span class="text-sm text-ink-subtle" title={request.kindLongName}>{request.kindShortName}</span>
	<RequestStatusPill {request} />
	{#if request.impliesVariation}
		<Badge label="Variation" tone="warning" />
	{/if}
	{#if request.isCriticalPath}
		<Badge label="Critical path" tone="negative" />
	{/if}
</div>
<PageTitle size="compact">{request.title}</PageTitle>
