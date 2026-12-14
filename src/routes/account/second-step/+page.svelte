<script lang="ts">
	import AuthenticatorSetUpForm from '$lib/components/account/secondStep/AuthenticatorSetUpForm.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SecondStepChoice from '$lib/components/account/secondStep/SecondStepChoice.svelte';
	import SecondStepCodeForm from '$lib/components/account/secondStep/SecondStepCodeForm.svelte';
	import LostSecondStepForm from '$lib/components/account/secondStep/LostSecondStepForm.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { noticeClasses } from '$lib/components/account/accountFormStyles';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { secondStepMethods } from '$lib/data/secondStep/secondStepRules';

	let { data, form } = $props();

	const setUp = $derived(form?.setUp ?? null);
	const isEmailed = $derived(data.method === secondStepMethods.emailedCode || form?.isEmailing === true);
	const isGivingCode = $derived(data.method !== null || isEmailed);
	const introductions = {
		answering: 'Your account has two-step sign-in. Give your second step to finish signing in.',
		required: 'Your Business Today staff add a second step before anything else, so a stolen password alone cannot open a company\'s records. Choose one.',
		choosing: 'Add a second step, so a stolen password alone cannot open your account. Choose one.'
	};
	const introduction = $derived(
		data.method !== null ? introductions.answering : data.mustSetUp ? introductions.required : introductions.choosing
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
		{#if data.method !== null}
			<LostSecondStepForm />
		{/if}
	{:else}
		<SecondStepChoice emailAddress={data.emailAddress} />
	{/if}
	<div class="flex items-center justify-between border-t border-line pt-4">
		<form method="POST" action="?/signOut">
			<SubmitButton class={quietButtonClasses} savingLabel="Signing out…">Sign out</SubmitButton>
		</form>
		{#if data.method === null && !data.mustSetUp}
			<a href="/account" class={quietButtonClasses}>Not now</a>
		{/if}
	</div>
</div>
