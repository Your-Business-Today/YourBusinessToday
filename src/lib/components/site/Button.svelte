<script lang="ts">
	import type { Snippet } from 'svelte';
	import ButtonState from './ButtonState.svelte';
	import { classesForButton } from './buttonClasses';
	import type { ButtonLook, ButtonSize } from './buttonLooks';
	import { NativeSubmission } from '$lib/client/nativeSubmission.svelte';
	import { doneWordFor } from './doneWords';

	let {
		look = 'secondary',
		size = 'small',
		type = 'button',
		name,
		value,
		href,
		label,
		isDestructive = false,
		isIconOnly = false,
		isSaving = false,
		isSaved = false,
		savingLabel = 'Saving…',
		savedLabel,
		disabled = false,
		onclick,
		children
	}: {
		look?: ButtonLook;
		size?: ButtonSize;
		type?: 'button' | 'submit';
		name?: string;
		value?: string;
		href?: string;
		label?: string;
		isDestructive?: boolean;
		isIconOnly?: boolean;
		isSaving?: boolean;
		isSaved?: boolean;
		savingLabel?: string;
		savedLabel?: string;
		disabled?: boolean;
		onclick?: (event: MouseEvent) => void;
		children: Snippet;
	} = $props();

	const classes = $derived(classesForButton({ look, size, isDestructive, isIconOnly }));
	const nativeSubmission = new NativeSubmission();
	const isWorking = $derived(isSaving || nativeSubmission.isSending);
	const doneWord = $derived(savedLabel ?? doneWordFor(savingLabel));
</script>

{#if href === undefined}
	<button {type} {name} {value} {onclick} {@attach (button) => nativeSubmission.watch(button)} disabled={isWorking || disabled} aria-busy={isWorking} aria-label={label} class={classes}>
		<ButtonState isSaving={isWorking} {isSaved} {savingLabel} savedLabel={doneWord} {children} />
	</button>
	<span class="sr-only" aria-live="polite">{isSaved ? doneWord : ''}</span>
{:else}
	<a {href} {onclick} aria-label={label} class={classes}>{@render children()}</a>
{/if}
