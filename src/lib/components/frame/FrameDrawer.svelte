<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { fade, fly } from 'svelte/transition';
	import { backdropFade, drawerSlide } from '$lib/client/motion';
	import { keyboardKeys } from '$lib/client/keyboardKeys';
	import type { Snippet } from 'svelte';

	let { onClose, children }: { onClose: () => void; children: Snippet } = $props();

	let closeButton: HTMLButtonElement;

	$effect(() => closeButton.focus());

	function closeOnEscape(event: KeyboardEvent): void {
		if (event.key !== keyboardKeys.escape) return;
		event.preventDefault();
		onClose();
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

<button
	type="button"
	aria-label="Close menu"
	tabindex="-1"
	class="fixed inset-0 z-40 bg-scrim/60 md:hidden"
	transition:fade={backdropFade}
	onclick={onClose}
></button>

<div
	role="dialog"
	aria-modal="true"
	aria-label="Menu"
	data-sveltekit-replacestate
	class="fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] border-r border-line bg-surface
		pb-[env(safe-area-inset-bottom)] md:hidden"
	transition:fly={drawerSlide}
>
	<button
		bind:this={closeButton}
		type="button"
		aria-label="Close menu"
		class="inline-flex items-center gap-1 absolute top-3 right-3 rounded p-1 text-band-muted transition hover:text-band-ink"
		onclick={onClose}
	>
		<LineIcon kind="close" class="h-6 w-6" />
	</button>
	{@render children()}
</div>
