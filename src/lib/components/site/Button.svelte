<script lang="ts">
	import type { Snippet } from 'svelte';
	import ButtonState from './ButtonState.svelte';
	import { classesForButton } from './buttonClasses';
	import type { ButtonLook, ButtonSize } from './buttonLooks';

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
		savedLabel = 'Saved',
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
</script>

{#if href === undefined}
	<button {type} {name} {value} {onclick} disabled={isSaving || disabled} aria-busy={isSaving} aria-label={label} class={classes}>
		<ButtonState {isSaving} {isSaved} {savingLabel} {savedLabel} {children} />
	</button>
	<span class="sr-only" aria-live="polite">{isSaved ? savedLabel : ''}</span>
{:else}
	<a {href} {onclick} aria-label={label} class={classes}>{@render children()}</a>
{/if}
