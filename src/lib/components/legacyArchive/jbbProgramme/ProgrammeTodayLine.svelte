<script lang="ts">
	import { todayStyleOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';

	let { ruler }: { ruler: ProgrammeRuler } = $props();

	const todayStyle = $derived(todayStyleOf(ruler));
</script>

{#if todayStyle !== null}
	<div class="absolute inset-y-0 w-px bg-information/60" style={todayStyle} title="The day of the export"></div>
{/if}
