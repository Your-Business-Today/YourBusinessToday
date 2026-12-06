<script lang="ts">
	import type { Snippet } from 'svelte';
	import ButtonState from './ButtonState.svelte';
	import { classesForButton } from './buttonClasses';

	let {
		isSaving = false,
		isSaved = false,
		disabled = false,
		savingLabel = 'Saving…',
		savedLabel = 'Saved',
		class: buttonClasses = classesForButton({ look: 'primary', size: 'small', isDestructive: false, isIconOnly: false }),
		children
	}: {
		isSaving?: boolean;
		isSaved?: boolean;
		disabled?: boolean;
		savingLabel?: string;
		savedLabel?: string;
		class?: string;
		children: Snippet;
	} = $props();
</script>

<button
	type="submit"
	disabled={isSaving || disabled}
	aria-busy={isSaving}
	class={`inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:cursor-not-allowed ${buttonClasses}`}
>
	<ButtonState {isSaving} {isSaved} {savingLabel} {savedLabel} {children} />
</button>
<span class="sr-only" aria-live="polite">{isSaved ? savedLabel : ''}</span>
