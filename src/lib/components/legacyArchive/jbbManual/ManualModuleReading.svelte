<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedManualModule } from '$lib/legacyArchives/jbb/manual/archivedManualModule';

	let { module }: { module: ArchivedManualModule } = $props();

	const { linkedFormSlugs } = $derived(module);
	const readLine = $derived(`Read by ${module.acknowledgedCount}`);
</script>

<DashboardPanel>
	<div class="flex flex-col gap-3 px-6 py-5">
		<div class="flex items-start justify-between gap-4">
			<div class="flex flex-col gap-1">
				<p class="font-mono text-xs text-ink-subtle">{module.code} · v{module.publishedVersion} · approved {keptDateOf(module.approvedAt)}</p>
				<h3 class="text-base font-semibold text-ink"><a href={module.href}>{module.title}</a></h3>
				{#if module.purpose !== ''}<p class="text-sm text-ink-subtle">{module.purpose}</p>{/if}
			</div>
			<Badge label={readLine} tone="neutral" />
		</div>
		<ProseText text={module.publishedBody} />
		{#if linkedFormSlugs.length > 0}
			<p class="text-xs text-ink-subtle">Forms: {linkedFormSlugs.join(', ')}</p>
		{/if}
		{#if module.linkedStandards !== ''}
			<p class="text-xs text-ink-subtle">Standards: {module.linkedStandards}</p>
		{/if}
	</div>
</DashboardPanel>
