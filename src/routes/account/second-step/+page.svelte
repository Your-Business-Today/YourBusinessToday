<script lang="ts">
	import AuthenticatorSetUpForm from '$lib/components/account/secondStep/AuthenticatorSetUpForm.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SecondStepChoice from '$lib/components/account/secondStep/SecondStepChoice.svelte';
	import SecondStepCodeForm from '$lib/components/account/secondStep/SecondStepCodeForm.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { noticeClasses } from '$lib/components/account/accountFormStyles';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { secondStepMethods } from '$lib/data/secondStep/secondStepRules';

	let { data, form } = $props();

	const setUp = $derived(form?.setUp ?? null);
	const isEmailed = $derived(data.method === secondStepMethods.emailedCode || form?.isEmailing === true);
	const isGivingCode = $derived(data.method !== null || isEmailed);
	const introduction = $derived(
		data.method === null
			? 'Add a second step, so a stolen password alone cannot open your account. Choose one.'
			: 'Your account has two-step sign-in. Give your second step to finish signing in.'
	);
</script>

<svelte:head>
	<title>Two-step sign-in — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-md flex-col gap-6 px-6 py-16">
	<div class="flex flex-col gap-2">
		<PageTitle>Two-step sign-in</PageTitle>
		<p class="text-ink-muted">{introduction}</p>
	</div>
	<FormErrorNote message={form?.message ?? null} />
	{#if form?.notice}
		<p class={noticeClasses}>{form.notice}</p>
	{/if}
	{#if setUp !== null}
		<AuthenticatorSetUpForm {setUp} next={data.next} />
	{:else if isGivingCode}
		<SecondStepCodeForm {isEmailed} emailAddress={data.emailAddress} next={data.next} />
	{:else}
		<SecondStepChoice emailAddress={data.emailAddress} />
	{/if}
	<div class="flex items-center justify-between border-t border-line pt-4">
		<form method="POST" action="?/signOut">
			<SubmitButton class={quietButtonClasses} savingLabel="Signing out…">Sign out</SubmitButton>
		</form>
		{#if data.method === null}
			<a href="/account" class={quietButtonClasses}>Not now</a>
		{/if}
	</div>
</div>
