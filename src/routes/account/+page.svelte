<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import { enhance } from '$app/forms';
	import DisplayNameForm from '$lib/components/account/DisplayNameForm.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SecondStepPanel from '$lib/components/account/secondStep/SecondStepPanel.svelte';

	let { data, form } = $props();

	let isProfileModalOpen = $state(false);

	const signOutTracker = new FormTracker();
</script>

<svelte:head>
	<title>Account — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div class="flex flex-col gap-1">
			<PageTitle>Account</PageTitle>
			<p class="text-ink-muted">{data.userEmail}</p>
		</div>
		<form method="POST" action="?/signOut" use:enhance={signOutTracker.submit()}>
			<SubmitButton
				isSaving={signOutTracker.isSaving} isSaved={signOutTracker.isSaved}
				savingLabel="Signing out…"
				class="rounded border border-line px-6 py-2.5 font-display text-sm text-ink-muted
					transition hover:border-negative hover:text-negative"
			>
				Sign out
			</SubmitButton>
		</form>
	</div>
	<FormOutcomeNote message={form?.message} />
	<div class="flex items-center justify-between rounded-md border border-line bg-surface p-6">
		<div>
			<p class="font-display text-sm text-ink-subtle">Display name</p>
			<p class="font-display text-lg">
				{data.displayName !== '' ? data.displayName : 'Not set'}
			</p>
		</div>
		<button
			type="button"
			onclick={() => (isProfileModalOpen = true)}
			class="rounded border border-line px-6 py-2.5 font-display text-sm text-ink-muted
				transition hover:border-action hover:text-action"
		>
			Edit profile
		</button>
	</div>
	{#if data.secondStepMethod !== null}
		<SecondStepPanel method={data.secondStepMethod} emailAddress={data.userEmail ?? ''} />
	{/if}
</div>

<Modal title="Edit profile" bind:isOpen={isProfileModalOpen}>
	<DisplayNameForm displayName={data.displayName} onSaved={() => (isProfileModalOpen = false)} />
</Modal>
