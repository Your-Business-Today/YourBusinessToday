<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import OutboxList from '$lib/components/approaches/OutboxList.svelte';
	import OutboxReadingPane from '$lib/components/approaches/OutboxReadingPane.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { OutboxEntry } from '$lib/data/approaches/outboxEntry';

	let { data } = $props();
	const { entries } = $derived(data);

	const sideBySideWidth = '(min-width: 1024px)';

	let chosenId: string | null = $state(null);
	let readingPane: HTMLElement | undefined = $state();

	const selected = $derived(entries.find((entry) => entry.id === chosenId) ?? entries[0] ?? null);

	function read(entry: OutboxEntry) {
		chosenId = entry.id;
		const isSideBySide = window.matchMedia(sideBySideWidth).matches;
		if (isSideBySide) return;
		readingPane?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<svelte:head>
	<title>Outbox — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-10">
	<PageTitle>Outbox</PageTitle>
	<div class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
		<DashboardPanel title="Sent" count={entries.length} scrollHeightClass="lg:max-h-[calc(100vh-14rem)]">
			<OutboxList {entries} selectedId={selected?.id ?? null} onSelect={read} />
		</DashboardPanel>
		<div bind:this={readingPane} class="lg:sticky lg:top-20 lg:self-start">
			<DashboardPanel>
				{#if selected === null}
					<p class="p-6 text-chalk-subtle">Pick an email to read it.</p>
				{:else}
					<OutboxReadingPane entry={selected} />
				{/if}
			</DashboardPanel>
		</div>
	</div>
</div>
