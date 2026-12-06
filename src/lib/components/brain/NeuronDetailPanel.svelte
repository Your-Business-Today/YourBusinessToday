<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import NeuronConnectionList from './NeuronConnectionList.svelte';
	import NeuronPageGlance from './NeuronPageGlance.svelte';
	import { neuronKindLabel } from './neuronKinds';
	import type { NeuronConnection } from './neuronConnections';
	import type { BrainContext, BrainPageSummary } from '$lib/data/brainTypes';

	let {
		page,
		context,
		pageHref,
		glanceHref,
		connections,
		onOpenConnection,
		onClose
	}: {
		page: BrainPageSummary;
		context: BrainContext | undefined;
		pageHref: string;
		glanceHref: string;
		connections: NeuronConnection[];
		onOpenConnection: (slug: string) => void;
		onClose: () => void;
	} = $props();

	const kindLabel = $derived(neuronKindLabel(page.kind));
	const kindLine = $derived(context === undefined ? kindLabel : `${kindLabel} · ${context.name}`);
</script>

<aside
	data-covers-brain
	class="absolute inset-y-0 right-0 z-20 flex w-full max-w-lg flex-col border-l border-line
		bg-surface"
>
	<header class="flex items-start gap-3 border-b border-line p-4 lg:p-5">
		<button
			type="button"
			onclick={onClose}
			aria-label="Close the page"
			class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line
				font-display text-sm text-ink-muted transition hover:border-line-strong hover:text-ink"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
		<div class="flex min-w-0 flex-col gap-1">
			<p class="font-display text-xs text-negative">{kindLine}</p>
			<h3 class="font-display text-xl font-medium text-ink">{page.title}</h3>
			<p class="text-sm text-ink-muted">{page.summary}</p>
		</div>
	</header>
	<div class="flex-1 overflow-y-auto">
		<NeuronPageGlance {glanceHref} />
		<NeuronConnectionList {connections} onOpen={onOpenConnection} />
	</div>
	<footer class="border-t border-line p-4">
		<a href={pageHref} class="inline-flex items-center gap-1 font-display text-sm text-ink-muted underline transition hover:text-ink">
			Open the full page<LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" />
		</a>
	</footer>
</aside>
