<script lang="ts">
	import type { Snippet } from 'svelte';
	import ButtonState from './ButtonState.svelte';
	import { classesForButton } from './buttonClasses';
	import { NativeSubmission } from '$lib/client/nativeSubmission.svelte';
	import { doneWordFor } from './doneWords';

	let {
		isSaving = false,
		isSaved = false,
		disabled = false,
		savingLabel = 'Saving…',
		savedLabel,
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

	const nativeSubmission = new NativeSubmission();
	const isWorking = $derived(isSaving || nativeSubmission.isSending);
	const doneWord = $derived(savedLabel ?? doneWordFor(savingLabel));
</script>

<button
	type="submit"
	{@attach (button) => nativeSubmission.watch(button)}
	disabled={isWorking || disabled}
	aria-busy={isWorking}
	class={`inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:cursor-not-allowed ${buttonClasses}`}
>
	<ButtonState isSaving={isWorking} {isSaved} {savingLabel} savedLabel={doneWord} {children} />
</button>
<span class="sr-only" aria-live="polite">{isSaved ? doneWord : ''}</span>
