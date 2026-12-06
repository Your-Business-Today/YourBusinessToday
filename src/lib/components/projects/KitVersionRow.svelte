<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import KitVersionBadge from './KitVersionBadge.svelte';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { webAddressLabel } from '$lib/data/webAddressLabel';
	import type { KitVersionEntry } from '$lib/server/kit/getKitVersionRegister';

	let { entry, latestKitVersion }: { entry: KitVersionEntry; latestKitVersion: string } = $props();

	const highlightClasses = $derived(entry.standing === 'behind' ? 'bg-caution-ground' : '');
	const readTimeLabel = $derived(
		entry.kitVersionReadAt === null ? 'never read' : `read ${formatBritishDateTime(entry.kitVersionReadAt)}`
	);
</script>

<li class={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5 ${highlightClasses}`}>
	<div class="flex min-w-0 flex-col">
		<a href={`/projects/${entry.projectId}`} class="truncate font-display text-sm transition hover:text-action">
			{entry.projectName}
		</a>
		<a
			href={entry.repositoryUrl}
			target="_blank"
			rel="noopener"
			class="inline-flex items-center gap-1 truncate text-xs text-ink-subtle transition hover:text-action"
		>
			{webAddressLabel(entry.repositoryUrl)}<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" />
		</a>
	</div>
	<div class="flex items-center gap-3">
		<span class="text-xs text-ink-faint">{readTimeLabel}</span>
		<KitVersionBadge
			repositoryUrl={entry.repositoryUrl}
			kitVersion={entry.kitVersion}
			kitVersionReadAt={entry.kitVersionReadAt}
			{latestKitVersion}
		/>
	</div>
</li>
