<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import {
		noticeClasses,
		primaryButtonClasses,
		quietButtonClasses
	} from './accountFormStyles';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';
	import { focusWhen } from '$lib/client/focusWhen';

	let {
		next = '',
		message = null,
		isProblem = false,
		emailAddress = ''
	}: { next?: string; message?: string | null; isProblem?: boolean; emailAddress?: string } = $props();

	let isCreatingAccount = $state(false);

	const signInAction = '?/signInWithPassword';
	const createAccountAction = '?/createAccount';
	const passwordResetAction = '?/sendPasswordReset';

	const problemMessage = $derived(isProblem ? message : null);
	const noticeMessage = $derived(isProblem ? null : message);
	const hasEmailAddress = $derived(emailAddress !== '');
	const shouldFocusPassword = $derived(isProblem && hasEmailAddress);
</script>

<form
	method="POST"
	action={isCreatingAccount ? createAccountAction : signInAction}
	class="flex flex-col gap-4"
>
	<input type="hidden" name="next" value={next} />
	<SmallCapsField label="Email">
		<input
			name="email"
			type="email"
			autocomplete="email"
			value={emailAddress}
			required
			class={fieldClasses}
		/>
	</SmallCapsField>
	<SmallCapsField label="Password">
		<input
			name="password"
			type="password"
			autocomplete={isCreatingAccount ? 'new-password' : 'current-password'}
			use:focusWhen={shouldFocusPassword}
			required
			class={fieldClasses}
		/>
	</SmallCapsField>
	<FormErrorNote message={problemMessage} />
	{#if noticeMessage !== null}
		<p class={noticeClasses}>{noticeMessage}</p>
	{/if}
	<SubmitButton class={primaryButtonClasses} savingLabel={isCreatingAccount ? 'Creating your account…' : 'Signing in…'}>
		{isCreatingAccount ? 'Create account' : 'Sign in'}
	</SubmitButton>
	{#if isCreatingAccount}
		<p class="text-xs text-ink-subtle">
			By creating an account you agree to our
			<a href="/terms" class="text-ink-muted underline underline-offset-4 hover:text-ink">Terms</a>
			and
			<a href="/privacy" class="text-ink-muted underline underline-offset-4 hover:text-ink">
				Privacy Statement</a
			>.
		</p>
	{/if}
	<div class="flex items-center justify-between">
		<button
			type="button"
			class={quietButtonClasses}
			onclick={() => (isCreatingAccount = !isCreatingAccount)}
		>
			{isCreatingAccount ? 'I already have an account' : 'Create an account'}
		</button>
		<button type="submit" formaction={passwordResetAction} formnovalidate class={quietButtonClasses}>
			Email me a reset link
		</button>
	</div>
</form>
