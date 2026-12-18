<script lang="ts">
	import { areaKindInks, areaKindNames } from './domainCloudLook';
	import type { SubdomainKind } from '$lib/data/businessBrainDomain';

	const kinds = Object.keys(areaKindNames) as SubdomainKind[];
</script>

<ul aria-label="What the colours mean" class="flex flex-wrap gap-x-5 gap-y-1 text-sm">
	{#each kinds as kind (kind)}
		<li class={areaKindInks[kind]}>{areaKindNames[kind]}</li>
	{/each}
</ul>
