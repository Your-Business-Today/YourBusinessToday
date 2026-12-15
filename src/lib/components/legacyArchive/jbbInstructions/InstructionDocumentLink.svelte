<script lang="ts">
	import type { ArchitectInstructionRow } from '$lib/legacyArchives/jbb/instructions/architectInstructions';

	let { instruction }: { instruction: ArchitectInstructionRow } = $props();

	const { documentHref, fileName } = $derived(instruction);
</script>

{#if documentHref === null}
	<span class="text-ink-subtle">{fileName === '' ? 'Awaited' : fileName}</span>
{:else}
	<a href={documentHref} class="hover:text-negative">{fileName}</a>
{/if}
