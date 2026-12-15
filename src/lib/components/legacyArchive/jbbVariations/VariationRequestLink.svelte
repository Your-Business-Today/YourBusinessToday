<script lang="ts">
	import type { VariationRequest } from '$lib/legacyArchives/jbb/variations/variationRequests';

	let { request }: { request: VariationRequest | null } = $props();
</script>

{#if request === null}
	<span class="text-ink-subtle">No request</span>
{:else}
	<a href={request.href} class="font-mono hover:text-negative">{request.label}</a>
{/if}
