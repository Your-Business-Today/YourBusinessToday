<script lang="ts">
	import type { SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';
	import SalesSkillVersionRow from './SalesSkillVersionRow.svelte';

	let { versions }: { versions: SalesSkillVersion[] } = $props();
</script>

{#if versions.length > 0}
	<details class="flex flex-col gap-2">
		<summary class="cursor-pointer text-sm font-semibold text-ink-subtle">Earlier wordings ({versions.length})</summary>
		<ul class="flex flex-col divide-y divide-line">
			{#each versions as version (version.id)}
				<SalesSkillVersionRow {version} />
			{/each}
		</ul>
	</details>
{/if}
