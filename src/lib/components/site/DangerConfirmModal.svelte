<script lang="ts">
	import DangerConfirmForm from './DangerConfirmForm.svelte';
	import { fade, fly } from 'svelte/transition';
	import { keyboardKeys } from '$lib/client/keyboardKeys';
	import { backdropFade, dialogRise } from '$lib/client/motion';
	import type { Snippet } from 'svelte';

	let {
		title,
		description,
		action,
		fields,
		submitLabel,
		savingLabel = 'Deleting…',
		confirmWord = null,
		isOpen = $bindable(),
		children
	}: {
		title: string;
		description: string;
		action: string;
		fields: Record<string, string>;
		submitLabel: string;
		savingLabel?: string;
		confirmWord?: string | null;
		isOpen: boolean;
		children?: Snippet;
	} = $props();

	function close() {
		isOpen = false;
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (!isOpen || event.key !== keyboardKeys.escape) return;
		event.preventDefault();
		close();
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

{#if isOpen}
	<div transition:fade={backdropFade} class="fixed inset-0 z-50 flex items-center justify-center bg-scrim/60 p-6">
		<div
			role="alertdialog"
			aria-modal="true"
			aria-label={title}
			in:fly={dialogRise}
			class="max-h-full w-full max-w-md overflow-y-auto rounded-md border border-negative bg-surface p-6"
		>
			<h2 class="font-display text-xl font-medium text-negative">{title}</h2>
			<p class="mt-3 text-sm text-ink-muted">{description}</p>
			<DangerConfirmForm {action} {fields} {submitLabel} {savingLabel} {confirmWord} onClose={close}>
				{@render children?.()}
			</DangerConfirmForm>
		</div>
	</div>
{/if}
