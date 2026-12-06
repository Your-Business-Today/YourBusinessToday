<script lang="ts">
	import { appMockupName, appMockupNavigation } from '$lib/data/home/appMockup';

	const [currentItem, ...otherItems] = appMockupNavigation;
</script>

<nav class="flex flex-col gap-1 border-r border-line bg-surface p-3" aria-hidden="true">
	<p class="mb-2 font-display text-xs font-bold">
		{appMockupName}<span class="text-action">.</span>
	</p>
	<p class="flex items-center gap-1 rounded bg-information-ground px-1.5 py-0.5 text-[0.45rem] text-ink">
		<span class="h-1 w-1 rounded-full bg-action"></span>{currentItem}
	</p>
	{#each otherItems as item (item)}
		<p class="flex items-center gap-1 px-1.5 py-0.5 text-[0.45rem] text-ink-subtle">
			<span class="h-1 w-1 rounded-sm border border-line"></span>{item}
		</p>
	{/each}
</nav>
