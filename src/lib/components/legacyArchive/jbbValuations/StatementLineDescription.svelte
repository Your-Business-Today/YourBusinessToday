<script lang="ts">
	import type { StatementLine } from '$lib/legacyArchives/jbb/valuations/statementLine';

	let { line }: { line: StatementLine } = $props();
</script>

<span class="block">{line.description}</span>
{#if line.lineTypeLabel !== ''}<span class="block text-xs text-ink-subtle">{line.lineTypeLabel}</span>{/if}
{#if line.comments !== ''}<span class="block text-xs text-ink-subtle">{line.comments}</span>{/if}
