<script lang="ts">
	import EmailPasswordForm from '$lib/components/account/EmailPasswordForm.svelte';
	import GoogleSignInButton from '$lib/components/account/GoogleSignInButton.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { page } from '$app/state';
	import { signInIntroductionFor } from '$lib/components/account/signInIntroduction';

	let { data, form } = $props();

	const introduction = $derived(signInIntroductionFor(page.url));
</script>

<svelte:head>
	<title>Sign in — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-md flex-col gap-6 px-6 py-16">
	{#if data.isInvited}
		<div class="rounded-md border border-positive bg-positive-ground px-5 py-4 text-sm text-ink-muted">
			{#if data.invitedBy !== ''}
				<strong class="text-ink">{data.invitedBy}</strong> has invited you to collaborate.
			{:else}
				You've been invited to collaborate.
			{/if}
			Sign in with the email address that received the invitation
			{data.next === '' ? 'and you can accept it from your workspace' : "and you'll land straight on it"}.
		</div>
	{/if}
	{#if data.isLinkSpent}
		<div class="rounded-md border border-negative bg-negative-ground px-5 py-4 text-sm text-ink-muted">
			That link has expired or has already been used. Put your email address in below and
			choose <strong class="text-ink">Email me a reset link</strong> for a new one.
		</div>
	{/if}
	<div class="flex flex-col gap-2">
		<PageTitle>Sign in</PageTitle>
		<p class="text-ink-muted">{introduction}</p>
	</div>
	<EmailPasswordForm
		next={data.next}
		message={form?.message ?? null}
		isProblem={form?.isProblem ?? false}
		emailAddress={form?.emailAddress ?? ''}
	/>
	<div class="flex items-center gap-3 font-display text-xs text-ink-faint">
		<span class="h-px flex-1 bg-line"></span>
		or
		<span class="h-px flex-1 bg-line"></span>
	</div>
	<GoogleSignInButton next={data.next} />
</div>
