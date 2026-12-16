<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { HeldPortal, PortalProviders } from '$lib/data/trustAndSecurity/portalProviders';

	let { portals }: { portals: HeldPortal[] } = $props();

	const notRecorded = 'Not recorded yet: the page shows it as still to confirm.';

	function checkedLine(providers: PortalProviders | null): string {
		if (providers === null) return '';
		const checked = `Checked ${formatBritishDate(providers.lastCheckedOn)}`;
		if (providers.lapsesOn === null) return checked;
		return `${checked}, lapses ${formatBritishDate(providers.lapsesOn)}`;
	}

	function statementOf(providers: PortalProviders | null): string {
		return providers === null ? notRecorded : providers.statement;
	}
</script>

{#if portals.length === 0}
	<EmptyState message="No client portal is being built or in use, so the page names none." />
{:else}
	<ul class="flex flex-col divide-y divide-line">
		{#each portals as portal (portal.projectId)}
			<li class="flex flex-col gap-1 px-5 py-4">
				<span class="font-display text-xs text-ink-subtle">{portal.portalName}</span>
				{#if portal.hasLapsed}
					<Badge label="Lapsed, off the page" tone="warning" />
				{/if}
				<p class="text-ink">{statementOf(portal.providers)}</p>
				<p class="text-xs text-ink-faint">{checkedLine(portal.providers)}</p>
			</li>
		{/each}
	</ul>
{/if}
