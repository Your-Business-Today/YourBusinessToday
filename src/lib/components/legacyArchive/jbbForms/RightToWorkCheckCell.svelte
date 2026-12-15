<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { checkLineOf, routeLineOf } from '$lib/legacyArchives/jbb/forms/rightToWorkWords';
	import { gapsIn, isLate, lateCheckWords } from '$lib/legacyArchives/jbb/forms/rightToWorkRules';
	import type { ArchivedRightToWorkCheck } from '$lib/legacyArchives/jbb/forms/archivedRightToWorkCheck';

	let { check }: { check: ArchivedRightToWorkCheck } = $props();

	const gaps = $derived(gapsIn(check));
</script>

<span class="block">{routeLineOf(check)}</span>
<span class="block text-xs text-ink-subtle">{checkLineOf(check)}</span>
{#if isLate(check)}
	<span class="mt-1 block"><Badge label={lateCheckWords} tone="negative" /></span>
{/if}
{#if gaps.length > 0}
	<span class="mt-1 block text-xs text-caution">{gaps.join(', ')}</span>
{/if}
