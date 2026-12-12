<script lang="ts">
	import SigningRequestItem from './SigningRequestItem.svelte';
	import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';

	let { signingRequests, ukToday }: { signingRequests: DocumentSigningRequest[]; ukToday: string } = $props();
</script>

{#if signingRequests.length === 0}
	<p class="text-sm text-ink-muted">Not sent to be signed yet. Send it to anyone, with or without an account here.</p>
{:else}
	<ul class="flex flex-col divide-y divide-line">
		{#each signingRequests as request (request.id)}
			<SigningRequestItem {request} {ukToday} />
		{/each}
	</ul>
{/if}
